import { useState } from 'react';
import Card from './ui/Card.jsx';
import Button from './ui/Button.jsx';
import Icon from './ui/Icon.jsx';
import ConceptForm from './concepts/ConceptForm.jsx';
import ConceptCard from './concepts/ConceptCard.jsx';
import { CATEGORIES } from '../data/concepts.js';

const FILTERS = [{ id: 'all', label: 'Усі' }, ...CATEGORIES];

// Splitting Large Components: панель збирає форму, фільтр і список карток.
// Самі концепції живуть у App (lifting state up), тут лише фільтр.
export default function ConceptsPanel({ concepts, learnedIds, onAdd, onDelete, onToggleLearned }) {
  const [filter, setFilter] = useState('all');

  const visible = filter === 'all' ? concepts : concepts.filter((c) => c.category === filter);
  const learnedCount = concepts.filter((c) => learnedIds.includes(c.id)).length;

  return (
    <div className="grid">
      <Card title="Нова концепція" subtitle="React, JavaScript або CSS: опис до 500 символів">
        <ConceptForm onAdd={onAdd} />
      </Card>

      <Card title="Концепції для вивчення" subtitle={`Вивчено ${learnedCount} з ${concepts.length}`}>
        <div className="filters">
          <div className="filters__buttons">
            {FILTERS.map((f) => (
              <Button
                key={f.id}
                variant="outline"
                size="sm"
                active={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.id !== 'all' && <Icon name={f.id} size={14} />}
                {f.label}
              </Button>
            ))}
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="empty">У цій категорії ще немає концепцій.</p>
        ) : (
          <div className="concepts">
            {visible.map((concept) => (
              <ConceptCard
                key={concept.id}
                concept={concept}
                learned={learnedIds.includes(concept.id)}
                onToggleLearned={() => onToggleLearned(concept.id)}
                onDelete={() => onDelete(concept.id)}
              />
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
