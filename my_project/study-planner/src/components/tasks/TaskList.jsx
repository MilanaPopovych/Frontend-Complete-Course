import TaskItem from './TaskItem.jsx';

// Lists, Keys and Conditional Rendering.
export default function TaskList({ tasks, onToggle, onDelete, emptyText }) {
  // Conditional Rendering: ранній return, якщо список порожній.
  if (tasks.length === 0) {
    return <p className="empty">{emptyText}</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        // key: стабільний унікальний id, а не індекс масиву.
        <TaskItem key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}
