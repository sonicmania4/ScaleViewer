import { useState, useEffect, useCallback } from 'react';

/**
 * A hook that syncs state with localStorage for persistence across sessions.
 */
export function useLocalStorage<T>(key: string, defaultValue: T): [T, (value: T | ((prev: T) => T)) => void] {
    const [value, setValue] = useState<T>(() => {
        try {
            const stored = localStorage.getItem(key);
            return stored !== null ? (JSON.parse(stored) as T) : defaultValue;
        } catch {
            return defaultValue;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Storage full or unavailable — silently ignore
        }
    }, [key, value]);

    const setStoredValue = useCallback(
        (newValue: T | ((prev: T) => T)) => {
            setValue(newValue);
        },
        []
    );

    return [value, setStoredValue];
}
