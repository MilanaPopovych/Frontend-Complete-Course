import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';

// Значення статистики в шапці за підписом, напр. stat('Задач') → '3'
const stat = (label) => screen.getByText(label).previousElementSibling.textContent;
const taskTitles = () => screen.queryAllByRole('listitem').map((li) => li.querySelector('.task__title').textContent);

describe('Вкладка «Задачі»', () => {
  it('показує три стартові задачі', () => {
    render(<App />);
    expect(taskTitles()).toEqual(['Вивчити useReducer', 'Методи масивів: map, filter, reduce', 'Flexbox vs Grid']);
    expect(stat('Задач')).toBe('3');
  });

  it('не додає задачу з порожньою назвою', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Додати задачу' }));

    expect(screen.getByText('Введіть назву задачі')).toBeInTheDocument();
    expect(taskTitles()).toHaveLength(3);
  });

  it('додає нову задачу першою і очищує поле', async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByLabelText('Нова задача');
    await user.type(input, 'Вивчити Redux');
    await user.click(screen.getByRole('button', { name: 'Додати задачу' }));

    expect(taskTitles()[0]).toBe('Вивчити Redux');
    expect(input).toHaveValue('');
    expect(stat('Задач')).toBe('4');
  });

  it('позначає задачу виконаною і оновлює прогрес', async () => {
    const user = userEvent.setup();
    render(<App />);

    const item = screen.getByText('Flexbox vs Grid').closest('li');
    await user.click(within(item).getByRole('checkbox'));

    expect(item).toHaveClass('is-done');
    expect(stat('Виконано')).toBe('1');
    expect(screen.getByText('33%')).toBeInTheDocument();
  });

  it('фільтрує задачі живим пошуком', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText('Пошук задач'), 'GRID');
    expect(taskTitles()).toEqual(['Flexbox vs Grid']);

    await user.clear(screen.getByLabelText('Пошук задач'));
    await user.type(screen.getByLabelText('Пошук задач'), 'xyz');
    expect(screen.getByText('Нічого не знайдено.')).toBeInTheDocument();
  });
});

describe('Вкладка «Концепції»', () => {
  async function openConcepts() {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('tab', { name: /Концепції/ }));
    return user;
  }

  it('перемикає вкладку і показує три концепції-болванки', async () => {
    await openConcepts();
    expect(screen.getByRole('tab', { name: /Концепції/ })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'React концепція',
      'JavaScript концепція',
      'CSS концепція',
    ]);
  });

  it('додає концепцію CSS і показує її у фільтрі', async () => {
    const user = await openConcepts();

    await user.type(screen.getByLabelText('Назва концепції'), 'Flexbox');
    await user.click(screen.getByRole('radio', { name: 'CSS' }));
    await user.type(screen.getByLabelText('Короткий опис для вивчення'), 'Одновимірна розкладка елементів.');
    await user.click(screen.getByRole('button', { name: 'Додати до вивчення' }));
    await user.click(screen.getByRole('button', { name: 'CSS' }));

    const titles = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
    expect(titles).toEqual(['Flexbox', 'CSS концепція']);
  });

  it('згортає довгий опис і розгортає його по кліку', async () => {
    const user = await openConcepts();
    const longText = 'Дуже довгий опис концепції. '.repeat(8); // > 120 символів

    await user.type(screen.getByLabelText('Назва концепції'), 'Довга');
    await user.type(screen.getByLabelText('Короткий опис для вивчення'), longText);
    await user.click(screen.getByRole('button', { name: 'Додати до вивчення' }));

    const card = screen.getByRole('heading', { name: 'Довга' }).closest('article');
    expect(within(card).getByText(/…$/)).toBeInTheDocument();

    await user.click(within(card).getByRole('button', { name: /Показати повністю/ }));
    expect(within(card).getByText(longText.trim())).toBeInTheDocument();
    expect(within(card).getByRole('button', { name: /Згорнути/ })).toBeInTheDocument();
  });

  it('позначає концепцію вивченою', async () => {
    const user = await openConcepts();
    const card = screen.getByRole('heading', { name: 'React концепція' }).closest('article');

    await user.click(within(card).getByRole('button', { name: /Позначити вивченим/ }));

    expect(card).toHaveClass('is-learned');
    expect(stat('Вивчено концепцій')).toBe('1');
  });
});
