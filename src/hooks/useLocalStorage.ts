import { useState, useEffect, useCallback } from 'react';

const STORAGE_PREFIX = 'morsemaster_';
const SCHEMA_VERSION = '1.0';

interface UseLocalStorageOptions<T> {
  defaultValue: T;
  serialize?: (value: T) => string;
  deserialize?: (value: string) => T;
}

export function useLocalStorage<T>(
  key: string,
  options: UseLocalStorageOptions<T>
) {
  const {
    defaultValue,
    serialize = JSON.stringify,
    deserialize = JSON.parse,
  } = options;

  const fullKey = `${STORAGE_PREFIX}${key}`;
  const [value, setValue] = useState<T>(() => {
    try {
      const item = localStorage.getItem(fullKey);
      if (item) {
        const parsed = deserialize(item);
        // Check for schema version if it exists
        if (parsed && typeof parsed === 'object' && '_schemaVersion' in parsed) {
          if (parsed._schemaVersion !== SCHEMA_VERSION) {
            // Schema mismatch, return default
            return defaultValue;
          }
          // Remove schema version from returned value
          const { _schemaVersion, ...data } = parsed;
          void _schemaVersion; // Explicitly mark as intentionally unused
          return data as T;
        }
        return parsed;
      }
      return defaultValue;
    } catch (error) {
      console.error(`Error reading from localStorage key "${fullKey}":`, error);
      return defaultValue;
    }
  });

  // Update localStorage when value changes
  useEffect(() => {
    try {
      const toStore = {
        _schemaVersion: SCHEMA_VERSION,
        ...value,
      };
      localStorage.setItem(fullKey, serialize(toStore as T));
    } catch (error) {
      console.error(`Error setting localStorage key "${fullKey}":`, error);
      // Handle quota exceeded
      if (error instanceof Error && error.name === 'QuotaExceededError') {
        console.warn('LocalStorage quota exceeded. Clearing old data...');
        // Clear all morsemaster data except current
        Object.keys(localStorage).forEach(k => {
          if (k.startsWith(STORAGE_PREFIX) && k !== fullKey) {
            localStorage.removeItem(k);
          }
        });
        // Try again
        try {
          localStorage.setItem(fullKey, serialize(value));
        } catch (retryError) {
          console.error('Failed to store data even after cleanup:', retryError);
        }
      }
    }
  }, [fullKey, value, serialize]);

  const removeValue = useCallback(() => {
    try {
      localStorage.removeItem(fullKey);
      setValue(defaultValue);
    } catch (error) {
      console.error(`Error removing localStorage key "${fullKey}":`, error);
    }
  }, [fullKey, defaultValue]);

  return [value, setValue, removeValue] as const;
}

/**
 * Export all morsemaster data as JSON
 */
export function exportData(): string {
  const data: Record<string, unknown> = {};
  Object.keys(localStorage).forEach(key => {
    if (key.startsWith(STORAGE_PREFIX)) {
      data[key] = localStorage.getItem(key);
    }
  });
  return JSON.stringify(data, null, 2);
}

/**
 * Validate that a value is a JSON string representing a plain object.
 * This prevents importing arbitrary or non-object data into localStorage.
 */
function isValidStorageValue(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  try {
    const parsed = JSON.parse(value);
    return parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed);
  } catch {
    return false;
  }
}

/**
 * Import morsemaster data from JSON
 */
export function importData(jsonString: string): boolean {
  try {
    const data = JSON.parse(jsonString);
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('Import data must be a plain object');
    }
    Object.entries(data).forEach(([key, value]) => {
      if (!key.startsWith(STORAGE_PREFIX)) {
        console.warn(`Skipping key outside app namespace: ${key}`);
        return;
      }
      if (!isValidStorageValue(value)) {
        console.warn(`Skipping invalid localStorage value for key ${key}`);
        return;
      }
      localStorage.setItem(key, value);
    });
    return true;
  } catch (error) {
    console.error('Error importing data:', error);
    return false;
  }
}

/**
 * Clear all morsemaster data
 */
export function clearAllData(): void {
  Object.keys(localStorage).forEach(key => {
    if (key.startsWith(STORAGE_PREFIX)) {
      localStorage.removeItem(key);
    }
  });
}
