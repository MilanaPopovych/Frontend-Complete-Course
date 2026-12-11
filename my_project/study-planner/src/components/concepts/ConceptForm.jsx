import { useState } from 'react';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import { CATEGORIES } from '../../data/concepts.js';

const TITLE_MAX = 60;
const DESCRIPTION_MAX = 500;
const EMPTY_FORM = { title: '', category: 'react', description: '' };

// Перевірка винесена в чисту функцію: її легко читати й тестувати окремо.
function validate({ title, description }) {
  const errors = {};
  if (title.trim().length < 2) errors.title = 'Мінімум 2 символи';
  if (description.trim().length < 10) errors.description = 'Опишіть концепцію хоча б 10 символами';
  if (description.length > DESCRIPTION_MAX) errors.description = `Максимум ${DESCRIPTION_MAX} символів`;
  return errors;
}

// Forms and Real-Time Interactions: контрольовані поля, лічильники, помилки під час введення.
export default function ConceptForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [touched, setTouched] = useState({});

  const errors = validate(form);
  const isValid = Object.keys(errors).length === 0;
  const left = DESCRIPTION_MAX - form.description.length;

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(event) {
    setTouched((prev) => ({ ...prev, [event.target.name]: true }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!isValid) {
      setTouched({ title: true, description: true });
      return;
    }
    onAdd({
      title: form.title.trim(),
      category: form.category,
      description: form.description.trim(),
    });
    setForm(EMPTY_FORM);
    setTouched({});
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="concept-title">Назва концепції</label>
        <input
          id="concept-title"
          name="title"
          value={form.title}
          maxLength={TITLE_MAX}
          placeholder="Напр. Замикання (closures)"
          onChange={handleChange}
          onBlur={handleBlur}
          className={touched.title && errors.title ? 'has-error' : ''}
        />
        <div className="field__meta">
          <span className="field__error">{touched.title && errors.title}</span>
          <span>{form.title.length}/{TITLE_MAX}</span>
        </div>
      </div>

      <fieldset className="field">
        <legend>Технологія</legend>
        <div className="segmented">
          {CATEGORIES.map((c) => (
            <label key={c.id} className={`segmented__item ${form.category === c.id ? 'is-checked' : ''}`}>
              <input
                type="radio"
                name="category"
                value={c.id}
                checked={form.category === c.id}
                onChange={handleChange}
              />
              <Icon name={c.id} size={16} />
              {c.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field">
        <label htmlFor="concept-description">Короткий опис для вивчення</label>
        <textarea
          id="concept-description"
          name="description"
          rows={5}
          value={form.description}
          maxLength={DESCRIPTION_MAX}
          placeholder="Що це, навіщо потрібно і на що звернути увагу…"
          onChange={handleChange}
          onBlur={handleBlur}
          className={touched.description && errors.description ? 'has-error' : ''}
        />
        <div className="field__meta">
          <span className="field__error">{touched.description && errors.description}</span>
          {/* Лічильник змінює клас, коли символів лишається мало */}
          <span className={left <= 50 ? 'is-warning' : ''}>Залишилось {left}</span>
        </div>
      </div>

      <Button type="submit">
        <Icon name="plus" size={16} />
        Додати до вивчення
      </Button>
    </form>
  );
}
