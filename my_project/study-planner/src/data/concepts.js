// Версія стартових даних. Збільште її, коли змінюєте INITIAL_TASKS або
// INITIAL_CONCEPTS: збережені в браузері дані старої версії будуть замінені новими.
export const DATA_VERSION = 4;

// Зміна цього файлу під час розробки перезавантажує сторінку повністю.
// Без цього Fast Refresh зберіг би старий стан у пам'яті й записав би його
// в localStorage уже з новою версією.
if (import.meta.hot) {
  import.meta.hot.accept(() => window.location.reload());
}

// Дані для динамічного контенту: компоненти рендерять їх через map().
// id категорії збігається з назвою її SVG-іконки в Icon.jsx.
export const CATEGORIES = [
  { id: 'react', label: 'React' },
  { id: 'js', label: 'JavaScript' },
  { id: 'css', label: 'CSS' },
];

export const getCategory = (id) => CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];

export const INITIAL_TASKS = [
  { id: 1, title: 'Вивчити useReducer', category: 'react', priority: 'high', done: false },
  { id: 2, title: 'Методи масивів: map, filter, reduce', category: 'js', priority: 'medium', done: false },
  { id: 3, title: 'Flexbox vs Grid', category: 'css', priority: 'low', done: false },
];

// Концепції-болванки: по одній на кожну технологію.
export const INITIAL_CONCEPTS = [
  {
    id: 'react-placeholder',
    category: 'react',
    title: 'React концепція',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
  },
  {
    id: 'js-placeholder',
    category: 'js',
    title: 'JavaScript концепція',
    description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.',
  },
  {
    id: 'css-placeholder',
    category: 'css',
    title: 'CSS концепція',
    description: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
  },
];
