import { useEffect, useState } from "react";

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const savedItem = window.localStorage.getItem(key);
      return savedItem !== null ? JSON.parse(savedItem) : initialValue;
    } catch (error) {
      console.error(`Gagal membaca localStorage untuk key "${key}":`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Gagal menyimpan localStorage untuk key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}