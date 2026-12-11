import { useState } from 'react';
import Button from '../ui/Button.jsx';
import Badge from '../ui/Badge.jsx';
import Icon from '../ui/Icon.jsx';
import { getCategory } from '../../data/concepts.js';

// Опис, довший за цю кількість символів, показується згорнутим.
const PREVIEW_LENGTH = 120;

// Обрізає текст по межі слова, щоб не різати слово навпіл.
function truncate(text, limit) {
  const cut = text.slice(0, limit);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > limit * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

// Старі дані з localStorage могли мати поля short і details замість description.
function getDescription(concept) {
  return concept.description ?? [concept.short, concept.details].filter(Boolean).join(' ');
}

// Toggle Content with State: кожна картка має власний стан "розгорнуто".
export default function ConceptCard({ concept, learned, onToggleLearned, onDelete }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const category = getCategory(concept.category);

  const description = getDescription(concept);
  const isLong = description.length > PREVIEW_LENGTH;

  return (
    <article className={`concept concept--${concept.category} ${learned ? 'is-learned' : ''}`}>
      <div className="concept__head">
        <span className="concept__icon">
          <Icon name={concept.category} size={20} />
        </span>
        <h3>{concept.title}</h3>
        <Badge tone="neutral">{category.label}</Badge>
      </div>

      <div className="concept__body">
        {/* Conditional Rendering: короткий опис показується повністю, довгий згортається */}
        <p>{isLong && !isExpanded ? truncate(description, PREVIEW_LENGTH) : description}</p>
        {isLong && (
          <button
            type="button"
            className="concept__more"
            aria-expanded={isExpanded}
            onClick={() => setIsExpanded((v) => !v)}
          >
            {isExpanded ? 'Згорнути' : 'Показати повністю'}
            <Icon name={isExpanded ? 'chevronUp' : 'chevronDown'} size={14} />
          </button>
        )}
      </div>

      <div className="concept__actions">
        {concept.custom && (
          <Button variant="ghost" size="sm" onClick={onDelete} aria-label="Видалити концепцію">
            <Icon name="trash" size={16} />
          </Button>
        )}
        <Button
          variant={learned ? 'success' : 'outline'}
          size="sm"
          className="concept__learn"
          onClick={onToggleLearned}
        >
          <Icon name={learned ? 'checkCircle' : 'check'} size={16} />
          {learned ? 'Вивчено' : 'Позначити вивченим'}
        </Button>
      </div>
    </article>
  );
}
