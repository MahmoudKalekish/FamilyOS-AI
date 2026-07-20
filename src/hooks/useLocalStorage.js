import { useCallback, useEffect, useRef, useState } from "react";

/**
 * useLocalStorage — a drop-in replacement for useState that transparently
 * persists to the browser's localStorage. Data survives refreshes and is
 * synced across open tabs.
 *
 *   const [tasks, setTasks] = useLocalStorage("familyos.tasks", []);
 *
 * @param {string} key      storage key
 * @param {*}      initial  initial value (or lazy initializer function)
 */
export function useLocalStorage(key, initial) {
  const readValue = useCallback(() => {
    if (typeof window === "undefined") {
      return typeof initial === "function" ? initial() : initial;
    }
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) return typeof initial === "function" ? initial() : initial;
      return JSON.parse(raw);
    } catch (err) {
      console.warn(`useLocalStorage: could not read "${key}"`, err);
      return typeof initial === "function" ? initial() : initial;
    }
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  const [value, setValue] = useState(readValue);

  // Keep a ref so the setter is stable but always sees the latest value.
  const valueRef = useRef(value);
  valueRef.current = value;

  const setStoredValue = useCallback(
    (next) => {
      setValue((prev) => {
        const resolved = typeof next === "function" ? next(prev) : next;
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
        } catch (err) {
          console.warn(`useLocalStorage: could not write "${key}"`, err);
        }
        return resolved;
      });
    },
    [key]
  );

  // Sync when the same key changes in another tab/window.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== key) return;
      try {
        setValue(e.newValue === null ? (typeof initial === "function" ? initial() : initial) : JSON.parse(e.newValue));
      } catch {
        /* ignore malformed cross-tab payloads */
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps

  return [value, setStoredValue];
}

export default useLocalStorage;
