// Server-side prompt for generate-practice (gramatica.html "🎯 Practicar").
// Built from the repo's own grammar-data-{level}.js so a client can't inject
// arbitrary prompts into the shared grammar_practice_exercises bank.
import { readFileSync } from 'fs';
import { join } from 'path';
import vm from 'vm';

const LEVEL_TOPICS = {
    A1: 'saludos, familia, números, colores, objetos cotidianos',
    A2: 'saludos, familia, números, colores, objetos cotidianos, compras, comida, tiempo libre, viajes simples, rutina diaria',
    B1: 'saludos, familia, compras, comida, tiempo libre, viajes, rutina, trabajo, estudios, opiniones, noticias simples, experiencias personales',
    B2: 'familia, trabajo, estudios, opiniones, noticias, cultura, argumentación, temas abstractos, medio ambiente, sociedad',
    C1: 'cultura, argumentación, temas abstractos, sociedad, ámbito académico, expresiones matizadas, debates complejos, política, economía',
    C2: 'ámbito académico, debates complejos, política, economía, literatura, filosofía, ironía, lenguaje idiomático avanzado, retórica',
};

export const PRACTICE_EXERCISE_COUNT = 5;
// Spare candidates and a spare distractor: the review pass usually drops some.
const PRACTICE_CANDIDATES = 7;
export const PRACTICE_MIN_VALID = 3;

export const PRACTICE_SYSTEM_PROMPT =
    'Eres un profesor de alemán. Genera exactamente ' + PRACTICE_CANDIDATES + ' oraciones de práctica para una regla gramatical.\n' +
    'Responde ÚNICAMENTE con un objeto JSON:\n' +
    '{"oraciones":[{"de":"...","es":"...","distractores":["...","...","...","..."],"por_que_mal":["...","...","...","..."],"ordenes_validos":["..."]}]}\n' +
    '"de": oración correcta y natural en alemán que aplique la regla tal como se describe.\n' +
    '"es": traducción fiel al español. Debe reflejar el matiz que evalúa la regla (obligación, rumor, posibilidad…), de modo que solo "de" encaje con ella.\n' +
    '"distractores": exactamente 4 variantes de esa MISMA oración que NO sean una respuesta válida para "es". Cada una cambia solo el punto que evalúa la regla (caso, terminación, posición del verbo, auxiliar, conector), sin cambiar el vocabulario, el tema ni la longitud.\n' +
    'Prefiere distractores agramaticales. Solo si la regla distingue significados (p. ej. soll / will / dürfte) pueden ser gramaticales, siempre que signifiquen algo claramente distinto de "es".\n' +
    'NO sirven como distractor: otro orden de palabras también correcto, una construcción equivalente (una oración de relativo en lugar de un participio; "dadurch, dass" en lugar de "indem"), la misma oración negada, convertida en pregunta o en otro número, ni una falta de ortografía.\n' +
    '"por_que_mal": exactamente 4 explicaciones en español, una por distractor y en el mismo orden, de máximo 15 palabras, diciendo el error real y concreto que contiene.\n' +
    '"ordenes_validos": otros órdenes de "de" igualmente correctos, con las MISMAS palabras. Array vacío si no hay ninguno.\n' +
    'Las oraciones deben ser distintas entre sí y distintas a los ejemplos ya usados.\n' +
    'Usa vocabulario y temas apropiados al nivel CEFR indicado.';

export const PRACTICE_REVIEW_SYSTEM =
    'Eres un corrector nativo de alemán y revisas ejercicios de gramática para hispanohablantes. El alumno ve "ES" y debe elegir la única opción alemana correcta.\n' +
    'Responde ÚNICAMENTE con un objeto JSON: {"revisiones":[{"i":0,"de_ok":true,"es_ok":true,"distractores":[{"descartar":false,"motivo":"..."}],"ordenes_validos":[]}]}\n' +
    '"de_ok": false si DE tiene cualquier error gramatical u ortográfico, suena poco natural o no aplica la regla indicada.\n' +
    '"es_ok": false si ES no traduce fielmente DE, incluido el matiz de la regla.\n' +
    '"distractores": uno por distractor, en el mismo orden. Un distractor debe ser una respuesta INCORRECTA para ES. "descartar": false si lo es (lo normal). "descartar": true si un nativo aceptaría esa frase como alemán correcto para ES (otro orden correcto, construcción equivalente, variante admitida), si solo niega la frase, la convierte en pregunta o cambia el número, o si tienes dudas.\n' +
    '"motivo": explicación en español, de máximo 15 palabras, del error real del distractor. Comprueba el caso, el género y el número antes de nombrarlos. Si la frase es gramatical pero significa otra cosa, dilo así y no inventes un error gramatical.\n' +
    '"ordenes_validos": otros órdenes correctos de DE que usen exactamente las mismas palabras. Array vacío si no hay ninguno.';

const rulesCache = {};

export function levelRules(level) {
    if (!rulesCache[level]) {
        const ctx = { window: {} };
        const src = readFileSync(join(process.cwd(), `grammar-data-${level.toLowerCase()}.js`), 'utf8');
        vm.runInNewContext(src, ctx);
        rulesCache[level] = (ctx.window.GRAMMAR_DATA && ctx.window.GRAMMAR_DATA[level]) || [];
    }
    return rulesCache[level];
}

export function findRule(level, ruleId) {
    return levelRules(level).find(r => r.id === ruleId) || null;
}

function ruleContext(rule) {
    return (
        'Regla: ' + rule.titulo + ' — ' + rule.subtitulo + '\n' +
        'Resumen: ' + (rule.regla_base || '') + '\n' +
        (rule.excepciones ? 'Matices y excepciones: ' + rule.excepciones + '\n' : '') +
        'Clave: ' + rule.tip + '\n'
    );
}

export function buildPracticePrompt(rule, level, extraUsed) {
    const existing = [...rule.ejemplos.map(e => e.de), ...extraUsed].join(' / ');
    return (
        'Nivel: ' + level + '\n' +
        ruleContext(rule) +
        'Temas disponibles: ' + LEVEL_TOPICS[level] + '\n' +
        'Ejemplos YA USADOS (no repetir): ' + existing + '\n\n' +
        'Genera ' + PRACTICE_CANDIDATES + ' oraciones nuevas que practiquen esta regla. Varía los temas entre sí.'
    );
}

export function normalizePracticeItems(parsed) {
    const cleanList = arr => (Array.isArray(arr) ? arr : []).map(x => cleanSentence(x)).filter(Boolean);
    return (Array.isArray(parsed?.oraciones) ? parsed.oraciones : []).slice(0, 10).map(o => {
        const de = cleanSentence(o?.de);
        return {
            de,
            es: cleanSentence(o?.es),
            distractores: [...new Set(cleanList(o?.distractores))].filter(d => d !== de),
        };
    }).filter(o => o.de && o.es && o.distractores.length >= 3);
}

export function buildPracticeReviewPrompt(rule, level, items) {
    return 'Nivel: ' + level + '\n' + ruleContext(rule) + '\n' + items.map((it, i) =>
        `${i}.\nDE: ${it.de}\nES: ${it.es}\n` + it.distractores.map((d, k) => `  distractor ${k + 1}: ${d}`).join('\n')
    ).join('\n\n');
}

const wordKey = s => s.toLowerCase().replace(/[.,;:!?„“"]/g, '').split(/\s+/).filter(Boolean).sort().join(' ');

// Keeps only what the reviewer approved explicitly; explanations are the reviewer's, not the generator's.
export function applyPracticeReview(items, parsed) {
    const list = Array.isArray(parsed?.revisiones) ? parsed.revisiones : [];
    const byIndex = new Map(list.map(r => [Number(r?.i), r]));
    return items.flatMap((it, i) => {
        const r = byIndex.get(i);
        if (r?.de_ok !== true || r.es_ok !== true) return [];
        if (!Array.isArray(r.distractores) || r.distractores.length !== it.distractores.length) return [];
        const ordenes = (Array.isArray(r.ordenes_validos) ? r.ordenes_validos : [])
            .map(x => cleanSentence(x))
            .filter(x => x && x !== it.de && wordKey(x) === wordKey(it.de));
        const ok = it.distractores
            .map((d, k) => ({ d, motivo: cleanSentence(r.distractores[k]?.motivo), descartar: r.distractores[k]?.descartar !== false }))
            .filter(x => !x.descartar && x.motivo && !ordenes.includes(x.d))
            .slice(0, 3);
        if (ok.length < 3) return [];
        const row = { de: it.de, es: it.es, distractores: ok.map(x => x.d), por_que_mal: ok.map(x => x.motivo) };
        if (ordenes.length) row.ordenes_validos = ordenes.slice(0, 3);
        return [row];
    });
}

// Bank text is rendered by every client: drop markup characters and bound lengths.
export function cleanSentence(v, max = 300) {
    return typeof v === 'string' ? v.replace(/[<>]/g, '').trim().slice(0, max) : '';
}
