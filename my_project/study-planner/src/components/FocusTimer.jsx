import { useEffect, useState } from 'react';
import Card from './ui/Card.jsx';
import Button from './ui/Button.jsx';
import Icon from './ui/Icon.jsx';

const PRESETS = [15, 30, 50]; // хвилини

function formatTime(totalSeconds) {
  const m = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const s = String(totalSeconds % 60).padStart(2, '0');
  return `${m}:${s}`;
}

// useEffect: інтервал з cleanup, синхронізація document.title,
// а після завершення сесії повідомляємо батька (lifting state up).
export default function FocusTimer({ onSessionComplete }) {
  const [minutes, setMinutes] = useState(PRESETS[0]);
  const [secondsLeft, setSecondsLeft] = useState(PRESETS[0] * 60);
  const [isRunning, setIsRunning] = useState(false);

  // 1. Таймер: інтервал створюється лише коли isRunning === true.
  useEffect(() => {
    if (!isRunning) return;

    const id = setInterval(() => {
      setSecondsLeft((s) => Math.max(s - 1, 0));
    }, 1000);

    // Cleanup: прибираємо інтервал при паузі або розмонтуванні.
    return () => clearInterval(id);
  }, [isRunning]);

  // 2. Сесія завершилася.
  useEffect(() => {
    if (isRunning && secondsLeft === 0) {
      setIsRunning(false);
      onSessionComplete(minutes);
    }
  }, [isRunning, secondsLeft, minutes, onSessionComplete]);

  // 3. Заголовок вкладки браузера показує залишок часу.
  useEffect(() => {
    document.title = isRunning ? `${formatTime(secondsLeft)} · Study Planner` : 'Study Planner';
    return () => {
      document.title = 'Study Planner';
    };
  }, [isRunning, secondsLeft]);

  function selectPreset(value) {
    setIsRunning(false);
    setMinutes(value);
    setSecondsLeft(value * 60);
  }

  function reset() {
    setIsRunning(false);
    setSecondsLeft(minutes * 60);
  }

  const progress = 1 - secondsLeft / (minutes * 60);
  const isFinished = secondsLeft === 0;

  return (
    <Card title="Фокус-таймер" subtitle="Час автоматично додається до статистики в шапці">
      <div className="timer">
        <div className="timer__presets">
          {PRESETS.map((p) => (
            <Button key={p} variant="outline" size="sm" active={minutes === p} onClick={() => selectPreset(p)}>
              {p} хв
            </Button>
          ))}
        </div>

        <div className={`timer__display ${isRunning ? 'is-running' : ''} ${isFinished ? 'is-finished' : ''}`}>
          <svg viewBox="0 0 120 120" className="timer__ring">
            <circle cx="60" cy="60" r="52" className="timer__track" />
            <circle
              cx="60"
              cy="60"
              r="52"
              className="timer__fill"
              strokeDasharray={2 * Math.PI * 52}
              strokeDashoffset={2 * Math.PI * 52 * (1 - progress)}
            />
          </svg>
          <span className="timer__time">{formatTime(secondsLeft)}</span>
        </div>

        {isFinished && (
          <p className="timer__done">
            <Icon name="checkCircle" size={18} />
            Сесію завершено! Час зараховано.
          </p>
        )}

        <div className="timer__controls">
          {isFinished ? (
            <Button onClick={reset}>
              <Icon name="reset" size={16} />
              Ще раз
            </Button>
          ) : (
            <Button onClick={() => setIsRunning((r) => !r)}>
              <Icon name={isRunning ? 'pause' : 'play'} size={16} />
              {isRunning ? 'Пауза' : 'Старт'}
            </Button>
          )}
          <Button variant="ghost" onClick={reset}>
            <Icon name="reset" size={16} />
            Скинути
          </Button>
        </div>
      </div>
    </Card>
  );
}
