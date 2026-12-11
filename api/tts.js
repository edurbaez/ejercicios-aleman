import { verifyJWT, createRateLimiter, checkAccess } from './_lib.js';

const isRateLimited = createRateLimiter(30, 60_000, 'rl:tts');
const isDayLimited = createRateLimiter(500, 86_400_000, 'rl:tts:day');

const TTS_MODEL = 'gpt-realtime-2.1-mini';
const TTS_TIMEOUT_MS = 20_000;
const SAMPLE_RATE = 24000;
const VALID_VOICES = new Set(['alloy', 'ash', 'ballad', 'coral', 'echo', 'sage', 'shimmer', 'verse', 'marin', 'cedar']);
// Cached pages may still send voices that only the retired tts-1 had.
const LEGACY_VOICES = { onyx: 'cedar', nova: 'marin', fable: 'verse' };

// The realtime model is conversational: without this it answers the text instead of reading it.
const INSTRUCTIONS = 'You are a text-to-speech engine. Read the user text aloud exactly as written, in its own language. Never answer it, translate it or add words.';

function wavFromPcm(pcm) {
    const header = Buffer.alloc(44);
    header.write('RIFF');
    header.writeUInt32LE(36 + pcm.length, 4);
    header.write('WAVEfmt ', 8);
    header.writeUInt32LE(16, 16);
    header.writeUInt16LE(1, 20); // PCM
    header.writeUInt16LE(1, 22); // mono
    header.writeUInt32LE(SAMPLE_RATE, 24);
    header.writeUInt32LE(SAMPLE_RATE * 2, 28);
    header.writeUInt16LE(2, 32);
    header.writeUInt16LE(16, 34);
    header.write('data', 36);
    header.writeUInt32LE(pcm.length, 40);
    return Buffer.concat([header, pcm]);
}

// OpenAI offers no HTTP speech endpoint for this model, only the realtime WebSocket.
function synthesize(text, voice) {
    return new Promise((resolve, reject) => {
        const ws = new WebSocket(`wss://api.openai.com/v1/realtime?model=${TTS_MODEL}`, {
            headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
        });
        const chunks = [];
        const finish = (err) => {
            clearTimeout(timer);
            ws.close();
            if (err) reject(err);
            else resolve(wavFromPcm(Buffer.concat(chunks)));
        };
        const timer = setTimeout(() => finish(new Error('timeout')), TTS_TIMEOUT_MS);

        ws.onopen = () => ws.send(JSON.stringify({
            type: 'response.create',
            response: {
                conversation: 'none',
                output_modalities: ['audio'],
                audio: { output: { voice, format: { type: 'audio/pcm', rate: SAMPLE_RATE } } },
                instructions: INSTRUCTIONS,
                input: [{ type: 'message', role: 'user', content: [{ type: 'input_text', text }] }],
            },
        }));
        ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            if (data.type === 'response.output_audio.delta') chunks.push(Buffer.from(data.delta, 'base64'));
            else if (data.type === 'error') finish(new Error(data.error?.message || 'realtime error'));
            else if (data.type === 'response.done') {
                finish(data.response?.status === 'completed' && chunks.length ? null : new Error('incomplete audio'));
            }
        };
        ws.onerror = () => finish(new Error('socket error'));
        ws.onclose = () => finish(new Error('socket closed'));
    });
}

export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).end();

    const authHeader = req.headers.authorization || '';
    const token      = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
    if (!token) return res.status(401).json({ error: 'Autenticación requerida' });

    const jwtPayload = await verifyJWT(token);
    if (!jwtPayload) return res.status(401).json({ error: 'Token inválido o expirado' });

    const access = await checkAccess(jwtPayload.sub);
    if (!access.valid) {
        return res.status(403).json({ error: 'Acceso restringido', status: access.status, expires_at: access.expires_at });
    }

    if (await isRateLimited(jwtPayload.sub)) {
        return res.status(429).json({ error: 'Demasiadas peticiones. Espera un momento.' });
    }
    if (await isDayLimited(jwtPayload.sub)) {
        return res.status(429).json({ error: 'Has alcanzado el límite diario de voz. Vuelve mañana.' });
    }

    const { text, voice: requested = 'cedar' } = req.body || {};
    const voice = LEGACY_VOICES[requested] || requested;
    if (!text || typeof text !== 'string' || text.trim().length === 0) {
        return res.status(400).json({ error: 'text requerido' });
    }
    if (text.length > 500) {
        return res.status(400).json({ error: 'Texto demasiado largo (máx 500 caracteres)' });
    }
    if (!VALID_VOICES.has(voice)) {
        return res.status(400).json({ error: 'Voz inválida' });
    }

    if (!process.env.OPENAI_API_KEY) {
        return res.status(500).json({ error: 'OPENAI_API_KEY no configurada' });
    }

    try {
        const audio = await synthesize(text.trim(), voice);
        res.setHeader('Content-Type', 'audio/wav');
        res.setHeader('Cache-Control', 'private, max-age=3600');
        return res.status(200).send(audio);
    } catch (e) {
        console.error('[tts]', e.message);
        return res.status(502).json({ error: 'Error de TTS' });
    }
}
