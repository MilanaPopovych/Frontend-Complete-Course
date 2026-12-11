import { useEffect, useRef, useState } from 'react';

// Читає значення з localStorage.
// Якщо передано version, дані зберігаються як { version, value }:
// запис іншої версії або старого формату ігнорується, і береться initialValue.
function readStored(key, initialValue, version) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return initialValue;
    const parsed = JSON.parse(raw);

    if (version === undefined) return parsed;
    const isCurrent = parsed && typeof parsed === 'object' && !Array.isArray(parsed) && parsed.version === version;
    return isCurrent ? parsed.value : initialValue;
  } catch {
    return initialValue;
  }
}

// Кастомний хук: useState + useEffect.
// Значення читається з localStorage один раз (lazy initial state),
// а кожна зміна автоматично зберігається назад.
export function useLocalStorage(key, initialValue, { version } = {}) {
  const [value, setValue] = useState(() => readStored(key, initialValue, version));
  // Останнє записане значення. Запис відбувається лише тоді, коли змінилось
  // саме значення: зміна version без нових даних не перезаписує сховище.
  const lastSaved = useRef();

  useEffect(() => {
    if (lastSaved.current === value) return;
    lastSaved.current = value;
    const data = version === undefined ? value : { version, value };
    localStorage.setItem(key, JSON.stringify(data));
  }, [key, value, version]);

  return [value, setValue];
}
