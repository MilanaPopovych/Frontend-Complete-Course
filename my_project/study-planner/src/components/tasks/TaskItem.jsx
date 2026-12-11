import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';
import Icon from '../ui/Icon.jsx';
import { CATEGORIES } from '../../data/concepts.js';

// Один елемент списку. Нічого не змінює сам: викликає колбеки з props.
export default function TaskItem({ task, onToggle, onDelete }) {
  const category = CATEGORIES.find((c) => c.id === task.category);

  return (
    // Dynamic Class Toggle: виконані задачі отримують клас is-done.
    <li className={`task ${task.done ? 'is-done' : ''} task--${task.priority}`}>
      <label className="task__main">
        <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />
        <span className="task__title">{task.title}</span>
      </label>

      <div className="task__meta">
        <Badge tone="neutral">{category?.label}</Badge>
        <Badge tone={task.priority} />
        <Button variant="ghost" size="sm" onClick={() => onDelete(task.id)} aria-label="Видалити">
          <Icon name="x" size={16} />
        </Button>
      </div>
    </li>
  );
}
