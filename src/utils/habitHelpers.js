/**
 * Returns a local YYYY-MM-DD key for daily completion records.
 */
export function getTodayKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Returns a friendly greeting based on the local hour.
 */
export function getGreeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

/**
 * Formats a Date into a readable display string (e.g., "Tuesday, December 1, 2026").
 */
export function formatDisplayDate(date = new Date()) {
  return date.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Returns a short motivational message reflecting today's progress.
 */
export function getMotivationalMessage(totalHabits, completionPercent) {
  if (totalHabits === 0) {
    return 'Plant your first daily habit to begin tending your routine.';
  }
  if (completionPercent === 100) {
    return 'Every habit for today is complete—wonderful consistency!';
  }
  if (completionPercent >= 50) {
    return 'Great momentum today. Keep nurturing one small step at a time.';
  }
  if (completionPercent > 0) {
    return 'You have started strong—steady progress builds lasting roots.';
  }
  return 'A fresh day awaits. Small, consistent actions grow big results.';
}

/**
 * Safely reads and parses JSON data from localStorage.
 */
export function loadFromStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

/**
 * Safely serializes and saves data to localStorage.
 * Returns true on success, false if storage fails (e.g., quota exceeded).
 */
export function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/**
 * Generates a simple unique ID for newly created habits.
 */
export function createHabitId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `habit-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
