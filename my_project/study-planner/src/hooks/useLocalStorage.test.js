import { describe, expect, it } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { useLocalStorage } from './useLocalStorage.js';

const KEY = 'test-key';
const stored = () => JSON.parse(localStorage.getItem(KEY));

describe('useLocalStorage', () => {
  it('повертає початкове значення, якщо сховище порожнє', () => {
    const { result } = renderHook(() => useLocalStorage(KEY, ['a'], { version: 1 }));
    expect(result.current[0]).toEqual(['a']);
  });

  it('читає збережене значення поточної версії', () => {
    localStorage.setItem(KEY, JSON.stringify({ version: 1, value: ['збережене'] }));
    const { result } = renderHook(() => useLocalStorage(KEY, ['a'], { version: 1 }));
    expect(result.current[0]).toEqual(['збережене']);
  });

  it('ігнорує дані старої версії', () => {
    localStorage.setItem(KEY, JSON.stringify({ version: 1, value: ['старе'] }));
    const { result } = renderHook(() => useLocalStorage(KEY, ['нове'], { version: 2 }));
    expect(result.current[0]).toEqual(['нове']);
  });

  it('ігнорує старий формат без версії і зіпсований JSON', () => {
    localStorage.setItem(KEY, JSON.stringify(['старе']));
    expect(renderHook(() => useLocalStorage(KEY, [], { version: 1 })).result.current[0]).toEqual([]);

    localStorage.setItem(KEY, '{не json');
    expect(renderHook(() => useLocalStorage(KEY, [], { version: 1 })).result.current[0]).toEqual([]);
  });

  it('записує нове значення разом з версією', () => {
    const { result } = renderHook(() => useLocalStorage(KEY, 0, { version: 3 }));
    act(() => result.current[1](42));

    expect(result.current[0]).toBe(42);
    expect(stored()).toEqual({ version: 3, value: 42 });
  });
});
