import { describe, it, expect } from 'vitest';
import { normalizePracticeItems, applyPracticeReview } from '../../api/_practice.js';

const item = { de: 'Heute regnet es.', es: 'Hoy llueve.', distractores: ['a', 'b', 'c', 'd'] };
const ok = motivo => ({ descartar: false, motivo });
const bad = { descartar: true, motivo: 'x' };
const review = over => ({ revisiones: [{ i: 0, de_ok: true, es_ok: true, distractores: [ok('1'), ok('2'), ok('3'), ok('4')], ordenes_validos: [], ...over }] });

describe('normalizePracticeItems', () => {
    it('drops items with fewer than 3 distinct distractors', () => {
        expect(normalizePracticeItems({ oraciones: [{ de: 'x', es: 'y', distractores: ['a', 'a', 'x', 'b'] }] })).toEqual([]);
        expect(normalizePracticeItems(null)).toEqual([]);
    });
});

describe('applyPracticeReview', () => {
    it('keeps each explanation paired with its distractor after dropping one', () => {
        const [row] = applyPracticeReview([item], review({ distractores: [ok('1'), bad, ok('3'), ok('4')] }));
        expect(row.distractores).toEqual(['a', 'c', 'd']);
        expect(row.por_que_mal).toEqual(['1', '3', '4']);
    });
    it('rejects unreviewed, wrong or under-populated items', () => {
        expect(applyPracticeReview([item], {})).toEqual([]);
        expect(applyPracticeReview([item], review({ de_ok: false }))).toEqual([]);
        expect(applyPracticeReview([item], review({ es_ok: false }))).toEqual([]);
        expect(applyPracticeReview([item], review({ distractores: [ok('1')] }))).toEqual([]);
        expect(applyPracticeReview([item], review({ distractores: [ok('1'), bad, bad, ok('4')] }))).toEqual([]);
    });
    it('only accepts alternative orders made of the same words', () => {
        const [row] = applyPracticeReview([item], review({ ordenes_validos: ['Es regnet heute.', 'Es regnet jetzt.'] }));
        expect(row.ordenes_validos).toEqual(['Es regnet heute.']);
    });
});
