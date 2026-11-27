import { useEffect, useState } from "react";
export function useDebounce<T>(value: T, delay: number) {
  const [result, set] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => set(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return result;
}
