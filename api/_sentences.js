// Server-side prompt + validation for generate-sentences (oraciones.html).
// The client only sends level/tema/words; grammar rules come from the repo's
// grammar-data-{level}.js so no client text ever becomes a system prompt.
import { levelRules, cleanSentence } from './_practice.js';

export const SENTENCE_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
// Two model calls per batch (generation + correction) must fit in maxDuration 60 s.
export const MAX_WORDS_PER_CALL = 15;
export const SENTENCES_MODEL = 'gpt-6-luna';
export const SENTENCES_REVIEW_MODEL = 'gpt-6-luna';
const MAX_WORD_LEN = 60;
const MAX_TEMA_LEN = 80;
const MAX_RULE_IDS = 40;

const LEVEL_LENGTH = {
    A1: '5–8 palabras, frases principales simples',
    A2: '6–10 palabras',
    B1: '8–14 palabras, puede haber una subordinada',
    B2: '10–18 palabras, subordinadas y conectores variados',
    C1: '12–22 palabras, estructuras complejas y registro cuidado',
    C2: '14–26 palabras, estilo idiomático y matizado',
};

export const SENTENCES_SYSTEM_PROMPT =
    'Eres un profesor de alemán. Para cada palabra de la lista escribe UNA oración en alemán que la use de forma natural y que, ADEMÁS, aplique de forma visible la regla gramatical asignada a esa palabra.\n' +
    'Responde ÚNICAMENTE con un objeto JSON: {"oraciones":[{"i":0,"de":"...","es":"...","uso":"..."}]}\n' +
    '"i": el índice de la palabra en la lista. "de": la oración en alemán, correcta y natural. "es": traducción fiel al español.\n' +
    '"uso": copia LITERAL del fragmento de "de" (1–6 palabras) donde se aplica la regla asignada. Si la oración no contiene la regla, reescríbela hasta que la contenga: una oración sin la regla es un error.\n' +
    'La corrección gramatical es lo primero: nunca fuerces una construcción incorrecta o rara. Si la regla no encaja con la palabra, cambia la oración (otro sujeto, una subordinada, otro complemento) hasta que ambas convivan de forma correcta y natural.\n' +
    'La palabra puede aparecer flexionada (conjugada, declinada, en plural), pero debe ser reconocible.\n' +
    'Todas las oraciones giran en torno al tema indicado y son distintas entre sí. Vocabulario y estructuras adecuados al nivel CEFR indicado.';

// Correcting is more reliable than judging (same finding as KASUS_VERIFY_SYSTEM).
export const SENTENCES_REVIEW_SYSTEM =
    'Eres un corrector nativo de alemán. Recibes oraciones de ejemplo para estudiantes, cada una con su traducción al español.\n' +
    'Para cada una devuelve la versión corregida: gramática, concordancia, casos, orden de palabras, preposiciones y naturalidad (lo que diría un nativo). Si ya es correcta y natural, devuélvela idéntica.\n' +
    'Mantén la palabra objetivo, el tema y, si es posible, la estructura gramatical indicada. Ajusta la traducción si cambias la oración o si no es fiel.\n' +
    'Responde ÚNICAMENTE con un objeto JSON: {"oraciones":[{"i":0,"de":"...","es":"..."}]}';

export function buildReviewPrompt(items) {
    return items.map((it, i) =>
        `${i}. palabra: "${it.word}" · estructura: ${it.ruleTitle}\nDE: ${it.de}\nES: ${it.es}`).join('\n\n');
}

// Applies the corrections; `uso` is dropped when the corrected sentence no longer contains it.
export function applySentenceReview(items, parsed) {
    const list = Array.isArray(parsed?.oraciones) ? parsed.oraciones : [];
    const byIndex = new Map(list.map(o => [Number(o?.i), o]));
    return items.map((it, i) => {
        const o = byIndex.get(i);
        const de = cleanSentence(o?.de, 400);
        const es = cleanSentence(o?.es, 400);
        if (!it.ok || !de || !es) return it;
        const uso = it.uso && de.toLowerCase().includes(it.uso.toLowerCase()) ? it.uso : '';
        return { ...it, de, es, uso, aviso: wordAppears(it.word, de) ? '' : 'Revisa que use la palabra', corregida: de !== it.de };
    });
}

export function normalizeSentenceRequest(body) {
    const level = String(body.level || '').toUpperCase();
    if (!SENTENCE_LEVELS.includes(level)) return { error: 'level inválido (A1–C2)' };
    const tema = String(body.tema || '').replace(/[<>\n\r]/g, ' ').trim().slice(0, MAX_TEMA_LEN);
    if (!tema) return { error: 'tema requerido' };
    if (!Array.isArray(body.words) || !body.words.length) return { error: 'words requerido' };
    const words = body.words
        .map(w => String(w || '').replace(/[<>\n\r]/g, ' ').trim())
        .filter(w => w && w.length <= MAX_WORD_LEN)
        .slice(0, MAX_WORDS_PER_CALL);
    if (!words.length) return { error: 'words inválido' };
    const ruleIds = Array.isArray(body.ruleIds) ? body.ruleIds.slice(0, MAX_RULE_IDS).map(String) : [];
    return { level, tema, words, ruleIds };
}

// Rotates through a shuffled copy of the level's rules so a batch covers as many
// distinct rules as possible. `ruleIds` limits them to what the student has already seen.
export function assignRules(level, count, ruleIds = []) {
    const all = levelRules(level);
    const seen = all.filter(r => ruleIds.includes(r.id));
    const rules = seen.length ? seen : all;
    if (!rules.length) return [];
    const shuffled = [...rules].sort(() => Math.random() - 0.5);
    return Array.from({ length: count }, (_, i) => shuffled[i % shuffled.length]);
}

export function buildSentencesPrompt(level, tema, words, assigned, ruleIds = []) {
    const seen = levelRules(level).filter(r => ruleIds.includes(r.id)).map(r => r.titulo);
    const lines = words.map((w, i) => {
        const r = assigned[i];
        return `${i}. "${w}" → ${r.titulo}: ${r.regla_base || r.subtitulo || ''}`;
    });
    return (
        'Nivel: ' + level + '\n' +
        'Longitud orientativa: ' + LEVEL_LENGTH[level] + '\n' +
        'Tema: ' + tema + '\n\n' +
        (seen.length ? (level === 'A1' ? 'El estudiante solo ha visto estas reglas: ' : 'De este nivel, el estudiante solo ha visto estas reglas (además de todo lo de los niveles inferiores): ') + seen.join('; ') + '. No uses tiempos, casos ni estructuras que no conozca.\n\n' : '') +
        'Palabras (índice. "palabra" → regla asignada):\n' + lines.join('\n') + '\n\n' +
        'Escribe exactamente ' + words.length + ' oraciones, una por palabra, en el mismo orden.'
    );
}

const ARTICLE_RE = /^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|sich|zu)\s+/i;
const SEP_PREFIX_RE = /^(zurück|zusammen|statt|teil|fern|fest|weiter|durch|über|unter|nach|vor|weg|her|hin|los|auf|aus|ein|mit|bei|um|an|ab|zu)(?=.{3,})/;

function stemOf(t) {
    t = t.replace(/(en|n)$/, '');
    return t.length > 5 ? t.slice(0, -1) : t;
}

// Loose presence check: inflection changes endings and separable verbs split
// ("anrufen" → "rufe … an"), so compare stems of the entry's tokens. Strong-verb
// vowel changes still slip through, hence a warning instead of a rejection.
export function wordAppears(word, sentence) {
    const s = sentence.toLowerCase();
    const tokens = word.toLowerCase().replace(ARTICLE_RE, '').split(/[\s,/()!?.]+/).filter(t => t.length > 1 && !t.startsWith('-'));
    if (!tokens.length) return true;
    return tokens.some(t => {
        if (s.includes(stemOf(t))) return true;
        const m = t.match(SEP_PREFIX_RE);
        return !!m && s.includes(stemOf(t.slice(m[1].length)));
    });
}

export function validateSentences(parsed, words, assigned) {
    const list = Array.isArray(parsed?.oraciones) ? parsed.oraciones : [];
    const byIndex = new Map();
    for (const o of list) {
        const i = Number(o?.i);
        if (Number.isInteger(i) && i >= 0 && i < words.length && !byIndex.has(i)) byIndex.set(i, o);
    }
    return words.map((word, i) => {
        const rule = assigned[i];
        const o = byIndex.get(i);
        const de = cleanSentence(o?.de, 400);
        const es = cleanSentence(o?.es, 400);
        const base = { word, ruleId: rule.id, ruleTitle: rule.titulo };
        if (!de || !es) return { ...base, ok: false, error: 'sin oración' };
        const usoRaw = cleanSentence(o?.uso, 120);
        const uso = usoRaw && de.toLowerCase().includes(usoRaw.toLowerCase()) ? usoRaw : '';
        return { ...base, de, es, uso, ok: true, aviso: wordAppears(word, de) ? '' : 'Revisa que use la palabra' };
    });
}
