const PRIORITY_LABELS = { high: 'Високий', medium: 'Середній', low: 'Низький' };

// Маленький reusable-компонент: колір залежить від props.tone.
export default function Badge({ tone = 'neutral', children }) {
  return <span className={`badge badge--${tone}`}>{children ?? PRIORITY_LABELS[tone]}</span>;
}
