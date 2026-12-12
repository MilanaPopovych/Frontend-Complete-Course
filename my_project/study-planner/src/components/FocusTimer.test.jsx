import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import FocusTimer from './FocusTimer.jsx';

// Фальшивий час: тест "прокручує" секунди миттєво замість реального очікування.
beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

const time = () => document.querySelector('.timer__time').textContent;
const tick = (seconds) => act(() => vi.advanceTimersByTime(seconds * 1000));
const click = (name) => fireEvent.click(screen.getByRole('button', { name }));

function setup() {
  const onSessionComplete = vi.fn();
  const utils = render(<FocusTimer onSessionComplete={onSessionComplete} />);
  return { onSessionComplete, ...utils };
}

describe('FocusTimer', () => {
  it('показує пресети 15/30/50 хв і стартує з 15:00', () => {
    setup();
    expect(screen.getAllByRole('button', { name: /хв$/ }).map((b) => b.textContent)).toEqual([
      '15 хв',
      '30 хв',
      '50 хв',
    ]);
    expect(time()).toBe('15:00');
  });

  it('змінює тривалість при виборі пресету', () => {
    setup();
    click('50 хв');
    expect(time()).toBe('50:00');
  });

  it('відлічує час після старту і показує його в заголовку вкладки', () => {
    setup();
    click(/Старт/);
    tick(3);

    expect(time()).toBe('14:57');
    expect(document.title).toBe('14:57 · Study Planner');
    expect(screen.getByRole('button', { name: /Пауза/ })).toBeInTheDocument();
  });

  it('зупиняється на паузі', () => {
    setup();
    click(/Старт/);
    tick(5);
    click(/Пауза/);
    tick(10);

    expect(time()).toBe('14:55');
    expect(document.title).toBe('Study Planner');
  });

  it('скидає час кнопкою «Скинути»', () => {
    setup();
    click(/Старт/);
    tick(20);
    click(/Скинути/);

    expect(time()).toBe('15:00');
    expect(screen.getByRole('button', { name: /Старт/ })).toBeInTheDocument();
  });

  it('після завершення сесії повідомляє батька про 15 хвилин', () => {
    const { onSessionComplete } = setup();
    click(/Старт/);
    tick(15 * 60);

    expect(time()).toBe('00:00');
    expect(screen.getByText(/Сесію завершено/)).toBeInTheDocument();
    expect(onSessionComplete).toHaveBeenCalledTimes(1);
    expect(onSessionComplete).toHaveBeenCalledWith(15);
  });

  it('очищає інтервал при розмонтуванні (cleanup useEffect)', () => {
    const clearSpy = vi.spyOn(globalThis, 'clearInterval');
    const { unmount } = setup();
    click(/Старт/);
    tick(2);

    unmount();

    expect(clearSpy).toHaveBeenCalled();
    expect(vi.getTimerCount()).toBe(0); // жодного активного таймера не лишилось
    expect(document.title).toBe('Study Planner');
  });
});
