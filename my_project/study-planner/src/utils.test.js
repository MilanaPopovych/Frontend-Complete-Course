import { describe, expect, it } from 'vitest';
import { formatTime, truncate, validateConcept } from './utils.js';

describe('formatTime', () => {
  it.each([
    [900, '15:00'],
    [65, '01:05'],
    [0, '00:00'],
    [3000, '50:00'],
  ])('%i с → %s', (seconds, expected) => {
    expect(formatTime(seconds)).toBe(expected);
  });
});

describe('truncate', () => {
  it('не змінює текст, коротший за ліміт', () => {
    expect(truncate('Короткий текст', 120)).toBe('Короткий текст');
  });

  it('обрізає довгий текст по межі слова і додає «…»', () => {
    const text = 'слово '.repeat(40).trim(); // 239 символів
    const result = truncate(text, 120);

    expect(result.endsWith('…')).toBe(true);
    expect(result.length).toBeLessThanOrEqual(121);
    expect(result.slice(0, -1).endsWith('слово')).toBe(true); // слово не розірване
  });
});

describe('validateConcept', () => {
  it('повертає помилки для закороткої назви та опису', () => {
    const errors = validateConcept({ title: 'A', description: 'коротко' });
    expect(errors.title).toBeDefined();
    expect(errors.description).toBeDefined();
  });

  it('не повертає помилок для коректних даних', () => {
    const errors = validateConcept({ title: 'Замикання', description: 'Функція пам’ятає зовнішні змінні.' });
    expect(errors).toEqual({});
  });

  it('не приймає опис довший за 500 символів', () => {
    const errors = validateConcept({ title: 'Назва', description: 'a'.repeat(501) });
    expect(errors.description).toBe('Максимум 500 символів');
  });
});
