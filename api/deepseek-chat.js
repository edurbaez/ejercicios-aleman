import { verifyJWT, createRateLimiter, checkAccess, fetchWithRetry, validateProxyMessages } from './_lib.js';

const isRateLimited = createRateLimiter(20, 60_000, 'rl:deepseek-chat');
const isDayLimited = createRateLimiter(300, 86_400_000, 'rl:deepseek-chat:day');

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
    if (!token) {
        return res.status(401).json({ error: 'Autenticación requerida' });
    }
    const jwtPayload = await verifyJWT(token);
    if (!jwtPayload) {
        return res.status(401).json({ error: 'Token inválido o expirado' });
    }

    const access = await checkAccess(jwtPayload.sub);
    if (!access.valid) {
        return res.status(403).json({ error: 'Acceso restringido', status: access.status, expires_at: access.expires_at });
    }

    if (await isRateLimited(jwtPayload.sub)) {
        return res.status(429).json({ error: 'Demasiadas peticiones. Espera un momento.' });
    }
    if (await isDayLimited(jwtPayload.sub)) {
        return res.status(429).json({ error: 'Has alcanzado el límite diario. Vuelve mañana.' });
    }

    const { messages, system, max_tokens, json } = req.body || {};

    const invalid = validateProxyMessages(messages, system);
    if (invalid) return res.status(400).json({ error: invalid });
    if (system && String(system).length > 2000) {
        return res.status(400).json({ error: 'System prompt demasiado largo' });
    }

    if (!process.env.DEEPSEEK_API_KEY) {
        return res.status(500).json({ error: 'DEEPSEEK_API_KEY no configurada en Vercel' });
    }

    const resolvedMaxTokens =
        Number.isInteger(max_tokens) && max_tokens > 0 && max_tokens <= 4096
            ? max_tokens
            : 500;

    const body = {
        model: 'deepseek-v4-flash',
        max_tokens: resolvedMaxTokens,
        messages: system
            ? [{ role: 'system', content: String(system) }, ...messages]
            : messages,
        // Thinking mode is on by default (high effort) and its reasoning tokens eat into
        // max_tokens, sometimes leaving none for the actual reply (empty `content`, intermittent).
        // Re-enable with { type: 'enabled' } if a caller ever needs deeper reasoning.
        thinking: { type: 'disabled' },
    };
    if (json === true) body.response_format = { type: 'json_object' };

    // DeepSeek occasionally returns HTTP 200 with an empty/whitespace-only content (unrelated
    // to the retryable-status handling in fetchWithRetry, which never sees this as a failure).
    // One retry clears it in practice; only surface the error if it happens twice in a row.
    let lastDebug = '';
    for (let attempt = 0; attempt < 2; attempt++) {
        try {
            const response = await fetchWithRetry('https://api.deepseek.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(body),
            });

            if (!response.ok) {
                const err = await response.json().catch(() => ({}));
                return res.status(response.status).json({ error: err?.error?.message || 'Error de DeepSeek' });
            }

            const data = await response.json();
            const reply = (data.choices?.[0]?.message?.content || '').trim();
            if (reply) {
                return res.status(200).json({ reply, truncated: data.choices?.[0]?.finish_reason === 'length' });
            }
            lastDebug = JSON.stringify(data).slice(0, 300);
        } catch (e) {
            return res.status(500).json({ error: 'Error interno', debug: e?.message });
        }
    }
    return res.status(500).json({ error: 'DeepSeek devolvió respuesta vacía', debug: lastDebug });
}
