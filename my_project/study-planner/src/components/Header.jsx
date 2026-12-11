import Icon from './ui/Icon.jsx';

// Props in Real Life: шапка лише показує дані, які їй передав App.
function StatItem({ label, value }) {
  return (
    <div className="stat">
      <span className="stat__value">{value}</span>
      <span className="stat__label">{label}</span>
    </div>
  );
}

export default function Header({ total, done, focusMinutes, learned }) {
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <header className="header">
      <div>
        <h1 className="header__title">
          <Icon name="book" size={28} />
          Study Planner
        </h1>
        <p className="header__subtitle">Плануй навчання, фокусуйся та повторюй концепції React, JavaScript і CSS</p>
      </div>

      <div className="header__stats">
        <StatItem label="Задач" value={total} />
        <StatItem label="Виконано" value={done} />
        <StatItem label="Вивчено концепцій" value={learned} />
        <StatItem label="Хв фокусу" value={focusMinutes} />
      </div>

      <div className="progress" aria-label={`Прогрес ${percent}%`}>
        <div className="progress__track">
          <div className="progress__bar" style={{ width: `${percent}%` }} />
        </div>
        <span className="progress__text">{percent}%</span>
      </div>
    </header>
  );
}
