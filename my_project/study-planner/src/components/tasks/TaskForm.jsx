import { useState } from 'react';
import Button from '../ui/Button.jsx';
import Badge from '../ui/Badge.jsx';
import Icon from '../ui/Icon.jsx';
import { CATEGORIES } from '../../data/concepts.js';

const MAX_LENGTH = 60;
const EMPTY_FORM = { title: '', category: 'react', priority: 'medium' };

// Forms and Real-Time Interactions:
// контрольовані поля, валідація "на льоту", лічильник символів і живий попередній перегляд.
export default function TaskForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [touched, setTouched] = useState(false);

  const trimmed = form.title.trim();
  const error =
    trimmed.length === 0
      ? 'Введіть назву задачі'
      : trimmed.length < 3
        ? 'Мінімум 3 символи'
        : null;
  const showError = touched && error;

  // Один обробник на всі поля завдяки атрибуту name.
  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setTouched(true);
    if (error) return;

    onAdd({ ...form, title: trimmed }); // колбек від батька (lifting state up)
    setForm(EMPTY_FORM);
    setTouched(false);
  }

  return (
    <form className="form"onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="title">Нова задача</label>
        <input
          id="title"
          name="title"
          value={form.title}
          maxLength={MAX_LENGTH}
          placeholder="Напр. Вивчити useReducer"
          onChange={handleChange}
          onBlur={() => setTouched(true)}
          className={showError ? 'has-error' : ''}
        />
        <div className="field__meta">
          <span className="field__error">{showError ? error : ''}</span>
          <span className={form.title.length > MAX_LENGTH - 10 ? 'is-warning' : ''}>
            {form.title.length}/{MAX_LENGTH}
          </span>
        </div>
      </div>

      <div className="form__row">
        <div className="field">
          <label htmlFor="category">Категорія</label>
          <select id="category" name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <fieldset className="field">
          <legend>Пріоритет</legend>
          <div className="radio-group">
            {['low', 'medium', 'high'].map((p) => (
              <label key={p} className={`radio ${form.priority === p ? 'is-checked' : ''}`}>
                <input
                  type="radio"
                  name="priority"
                  value={p}
                  checked={form.priority === p}
                  onChange={handleChange}
                />
                <Badge tone={p} />
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Живий попередній перегляд: з'являється лише коли є текст */}
      {trimmed && (
        <p className="form__preview">
          Попередній перегляд: <strong>{trimmed}</strong> · {CATEGORIES.find((c) => c.id === form.category).label}
        </p>
      )}

      <Button type="submit" disabled={touched && Boolean(error)}>
        <Icon name="plus" size={16} />
        Додати задачу
      </Button>
    </form>
  );
}
