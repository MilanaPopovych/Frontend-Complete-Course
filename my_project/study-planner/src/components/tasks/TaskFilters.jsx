import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';

const FILTERS = [
  { id: 'all', label: 'Усі' },
  { id: 'active', label: 'Активні' },
  { id: 'done', label: 'Виконані' },
];

// Повністю контрольований компонент: значення і сетери приходять ззовні.
export default function TaskFilters({ filter, onFilterChange, query, onQueryChange }) {
  return (
    <div className="filters">
      <div className="filters__buttons">
        {FILTERS.map((f) => (
          <Button
            key={f.id}
            variant="outline"
            size="sm"
            active={filter === f.id}
            onClick={() => onFilterChange(f.id)}
          >
            {f.label}
          </Button>
        ))}
      </div>
      <label className="search">
        <Icon name="search" size={16} />
        <input
          type="search"
          placeholder="Пошук…"
          aria-label="Пошук задач"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />
      </label>
    </div>
  );
}
