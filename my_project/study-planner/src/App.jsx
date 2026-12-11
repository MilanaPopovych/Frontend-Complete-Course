import { useCallback, useState } from 'react';
import Header from './components/Header.jsx';
import Tabs from './components/tabs/Tabs.jsx';
import TasksPanel from './components/tasks/TasksPanel.jsx';
import ConceptsPanel from './components/ConceptsPanel.jsx';
import FocusTimer from './components/FocusTimer.jsx';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { DATA_VERSION, INITIAL_CONCEPTS, INITIAL_TASKS } from './data/concepts.js';

// Lifting State Up: App зберігає стан, потрібний кільком компонентам
// (Header, TasksPanel, ConceptsPanel, FocusTimer), і передає його вниз через props.
export default function App() {
  const [tasks, setTasks] = useLocalStorage('sp-tasks', INITIAL_TASKS, { version: DATA_VERSION });
  const [concepts, setConcepts] = useLocalStorage('sp-concepts', INITIAL_CONCEPTS, { version: DATA_VERSION });
  const [learnedIds, setLearnedIds] = useLocalStorage('sp-learned', [], { version: DATA_VERSION });
  const [focusMinutes, setFocusMinutes] = useLocalStorage('sp-focus', 0);
  const [activeTab, setActiveTab] = useState('tasks');

  // ---- Задачі: оновлення стану незмінними (immutable) способами ----
  function addTask(task) {
    setTasks((prev) => [{ ...task, id: Date.now(), done: false }, ...prev]);
  }

  function toggleTask(id) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function clearDone() {
    setTasks((prev) => prev.filter((t) => !t.done));
  }

  // ---- Концепції ----
  function addConcept(concept) {
    setConcepts((prev) => [{ ...concept, id: `custom-${Date.now()}`, custom: true }, ...prev]);
  }

  function deleteConcept(id) {
    setConcepts((prev) => prev.filter((c) => c.id !== id));
    setLearnedIds((prev) => prev.filter((x) => x !== id));
  }

  function toggleLearned(id) {
    setLearnedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  // useCallback: стабільна функція, бо вона є залежністю useEffect у FocusTimer.
  const handleSessionComplete = useCallback(
    (minutes) => setFocusMinutes((m) => m + minutes),
    [setFocusMinutes]
  );

  // Похідні значення: обчислюються з існуючого стану, а не зберігаються окремо.
  const doneCount = tasks.filter((t) => t.done).length;
  const activeCount = tasks.length - doneCount;
  const toLearnCount = concepts.filter((c) => !learnedIds.includes(c.id)).length;

  const tabs = [
    {
      id: 'tasks',
      icon: 'tasks',
      label: 'Задачі',
      count: activeCount,
      content: (
        <TasksPanel
          tasks={tasks}
          onAdd={addTask}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onClearDone={clearDone}
        />
      ),
    },
    {
      id: 'concepts',
      icon: 'bulb',
      label: 'Концепції',
      count: toLearnCount,
      content: (
        <ConceptsPanel
          concepts={concepts}
          learnedIds={learnedIds}
          onAdd={addConcept}
          onDelete={deleteConcept}
          onToggleLearned={toggleLearned}
        />
      ),
    },
    {
      id: 'timer',
      icon: 'timer',
      label: 'Фокус',
      content: <FocusTimer onSessionComplete={handleSessionComplete} />,
    },
  ];

  return (
    <div className="app">
      <Header
        total={tasks.length}
        done={doneCount}
        learned={concepts.length - toLearnCount}
        focusMinutes={focusMinutes}
      />
      <main>
        <Tabs tabs={tabs} activeId={activeTab} onChange={setActiveTab} />
      </main>
    </div>
  );
}
