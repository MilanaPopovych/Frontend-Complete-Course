import { useState } from 'react';
import Card from '../ui/Card.jsx';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import TaskForm from './TaskForm.jsx';
import TaskFilters from './TaskFilters.jsx';
import TaskList from './TaskList.jsx';

// Splitting Large Components: панель лише збирає дрібні компоненти докупи.
// Самі задачі живуть у App; тут тільки стан UI (фільтр, пошук, показ форми).
export default function TasksPanel({ tasks, onAdd, onToggle, onDelete, onClearDone }) {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(true);

  // Похідні дані обчислюються під час рендеру, окремий стан для них не потрібен.
  const visibleTasks = tasks
    .filter((t) => (filter === 'active' ? !t.done : filter === 'done' ? t.done : true))
    .filter((t) => t.title.toLowerCase().includes(query.trim().toLowerCase()));

  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div className="grid">
      <Card
        title="Додати задачу"
        actions={
          // Toggle Content with State: показати або сховати форму.
          <Button variant="ghost" size="sm" onClick={() => setIsFormOpen((open) => !open)}>
            <Icon name={isFormOpen ? 'chevronUp' : 'chevronDown'} size={16} />
            {isFormOpen ? 'Сховати' : 'Показати'}
          </Button>
        }
      >
        {isFormOpen ? <TaskForm onAdd={onAdd} /> : <p className="muted">Форму сховано.</p>}
      </Card>

      <Card
        title="Мої задачі"
        subtitle={`Показано ${visibleTasks.length} з ${tasks.length}`}
        actions={
          doneCount > 0 && (
            <Button variant="danger" size="sm" onClick={onClearDone}>
              <Icon name="trash" size={16} />
              Очистити виконані ({doneCount})
            </Button>
          )
        }
      >
        <TaskFilters
          filter={filter}
          onFilterChange={setFilter}
          query={query}
          onQueryChange={setQuery}
        />
        <TaskList
          tasks={visibleTasks}
          onToggle={onToggle}
          onDelete={onDelete}
          emptyText={tasks.length === 0 ? 'Задач ще немає. Додайте першу!' : 'Нічого не знайдено.'}
        />
      </Card>
    </div>
  );
}
