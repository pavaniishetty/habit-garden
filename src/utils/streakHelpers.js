import { getTodayKey } from './habitHelpers.js';

const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

/**
 * Parses a YYYY-MM-DD string into a local-noon Date object.
 * Using local noon avoids UTC timezone drift and DST midnight shifts.
 * Returns null if the string is invalid or represents a non-existent calendar date.
 */
export function parseDateKey(dateKey) {
  if (typeof dateKey !== 'string' || !DATE_KEY_PATTERN.test(dateKey)) {
    return null;
  }

  const [yearStr, monthStr, dayStr] = dateKey.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);

  const date = new Date(year, month - 1, day, 12, 0, 0, 0);

  if (
    Number.isNaN(date.getTime()) ||
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

/**
 * Shifts a YYYY-MM-DD key by a whole number of local calendar days.
 * Positive offsets move forward; negative offsets move backward.
 * Returns null if the dateKey or offsetDays is invalid.
 */
export function shiftDateKey(dateKey, offsetDays) {
  if (typeof offsetDays !== 'number' || !Number.isFinite(offsetDays)) {
    return null;
  }

  const parsedDate = parseDateKey(dateKey);
  if (!parsedDate) {
    return null;
  }

  parsedDate.setDate(parsedDate.getDate() + Math.trunc(offsetDays));
  return getTodayKey(parsedDate);
}

/**
 * Returns the exact number of calendar days from olderKey to newerKey.
 * Returns null if either key is invalid.
 */
export function getDayDifference(olderKey, newerKey) {
  const olderDate = parseDateKey(olderKey);
  const newerDate = parseDateKey(newerKey);

  if (!olderDate || !newerDate) {
    return null;
  }

  const olderUtcDay = Date.UTC(
    olderDate.getFullYear(),
    olderDate.getMonth(),
    olderDate.getDate()
  );
  const newerUtcDay = Date.UTC(
    newerDate.getFullYear(),
    newerDate.getMonth(),
    newerDate.getDate()
  );

  return Math.round((newerUtcDay - olderUtcDay) / MS_PER_DAY);
}

/**
 * Returns an array of the last `days` local YYYY-MM-DD keys in chronological order,
 * ending with todayDate. Returns [] for invalid inputs.
 */
export function getLastNDaysKeys(days, todayDate = new Date()) {
  if (typeof days !== 'number' || !Number.isFinite(days) || days <= 0) {
    return [];
  }

  if (!(todayDate instanceof Date) || Number.isNaN(todayDate.getTime())) {
    return [];
  }

  const count = Math.floor(days);
  const todayKey = getTodayKey(todayDate);
  const keys = [];

  for (let offset = -(count - 1); offset <= 0; offset += 1) {
    const shifted = shiftDateKey(todayKey, offset);
    if (shifted) {
      keys.push(shifted);
    }
  }

  return keys;
}

/**
 * Derives streak, missed-day, and consistency metrics for a single habit
 * from the stored completionsByDate dictionary.
 */
export function calculateHabitStats(
  habit,
  completionsByDate,
  todayDate = new Date()
) {
  const emptyStats = {
    currentStreak: 0,
    longestStreak: 0,
    totalCompletedDays: 0,
    missedDaysCount: 0,
    consistencyPercent: 0,
  };

  if (!habit || !habit.id) {
    return emptyStats;
  }

  if (!(todayDate instanceof Date) || Number.isNaN(todayDate.getTime())) {
    return emptyStats;
  }

  const todayKey = getTodayKey(todayDate);

  // Determine the habit's local creation date key if createdAt is valid
  const createdKey = getHabitCreatedKey(habit, null);

  const safeCompletions =
    completionsByDate &&
    typeof completionsByDate === 'object' &&
    !Array.isArray(completionsByDate)
      ? completionsByDate
      : {};

  // Collect unique valid completion date keys within [createdKey, todayKey]
  const completedDateSet = new Set();

  for (const [dateKey, completedIds] of Object.entries(safeCompletions)) {
    if (!parseDateKey(dateKey)) continue;
    if (dateKey > todayKey) continue;
    if (createdKey && dateKey < createdKey) continue;

    if (Array.isArray(completedIds) && completedIds.includes(habit.id)) {
      completedDateSet.add(dateKey);
    }
  }

  const sortedCompletedKeys = Array.from(completedDateSet).sort();
  const totalCompletedDays = sortedCompletedKeys.length;

  // Current streak with today-grace rule:
  // If today is not completed yet, an active streak ending yesterday still counts.
  const completedToday = completedDateSet.has(todayKey);
  const yesterdayKey = shiftDateKey(todayKey, -1);

  let currentStreak = 0;
  let streakCursor = null;

  if (completedToday) {
    streakCursor = todayKey;
  } else if (yesterdayKey && completedDateSet.has(yesterdayKey)) {
    streakCursor = yesterdayKey;
  }

  while (streakCursor && completedDateSet.has(streakCursor)) {
    currentStreak += 1;
    streakCursor = shiftDateKey(streakCursor, -1);
  }

  // Longest streak across all valid completed dates
  let longestStreak = 0;
  let runningStreak = 0;

  for (let i = 0; i < sortedCompletedKeys.length; i += 1) {
    if (i === 0) {
      runningStreak = 1;
    } else {
      const diff = getDayDifference(
        sortedCompletedKeys[i - 1],
        sortedCompletedKeys[i]
      );
      runningStreak = diff === 1 ? runningStreak + 1 : 1;
    }
    if (runningStreak > longestStreak) {
      longestStreak = runningStreak;
    }
  }

  // Missed days & consistency (today never counts as missed)
  const effectiveStartKey =
    createdKey ?? (sortedCompletedKeys[0] || todayKey);
  const daysSinceStart = getDayDifference(effectiveStartKey, todayKey);

  if (daysSinceStart === null || daysSinceStart < 0) {
    return {
      currentStreak,
      longestStreak,
      totalCompletedDays,
      missedDaysCount: 0,
      consistencyPercent: 0,
    };
  }

  const pastDaysCount = daysSinceStart;
  const completedPastDays = completedToday
    ? totalCompletedDays - 1
    : totalCompletedDays;
  const missedDaysCount = Math.max(0, pastDaysCount - completedPastDays);

  const totalTrackedDays = daysSinceStart + 1;
  const evaluatedDays = completedToday ? totalTrackedDays : pastDaysCount;
  const consistencyPercent =
    evaluatedDays <= 0
      ? 0
      : Math.min(100, Math.round((totalCompletedDays / evaluatedDays) * 100));

  return {
    currentStreak,
    longestStreak,
    totalCompletedDays,
    missedDaysCount,
    consistencyPercent,
  };
}

/**
 * Returns a habit's local YYYY-MM-DD creation key, or fallbackKey if missing/invalid.
 * Handles both YYYY-MM-DD strings (via parseDateKey) and full ISO timestamps safely.
 */
export function getHabitCreatedKey(habit, fallbackKey) {
  if (!habit?.createdAt) return fallbackKey;
  if (parseDateKey(habit.createdAt)) {
    return habit.createdAt;
  }
  const parsed = new Date(habit.createdAt);
  if (Number.isNaN(parsed.getTime())) return fallbackKey;
  return getTodayKey(parsed);
}

/**
 * Computes active habits and unique completed count for a single YYYY-MM-DD dateKey.
 */
export function getDayActivitySummary(
  habits,
  completionsByDate,
  dateKey,
  todayKey
) {
  const safeHabits = Array.isArray(habits) ? habits : [];
  const activeHabits = safeHabits.filter(
    (habit) => getHabitCreatedKey(habit, todayKey) <= dateKey
  );

  const rawCompletedIds = completionsByDate?.[dateKey];
  const completedIdSet = new Set(
    Array.isArray(rawCompletedIds) ? rawCompletedIds : []
  );

  const completedCount = activeHabits.filter((habit) =>
    completedIdSet.has(habit.id)
  ).length;

  return {
    activeHabits,
    activeCount: activeHabits.length,
    completedCount,
    completedIdSet,
  };
}

/**
 * Calculates overall garden consistency metrics across all habits and completion records.
 * Reuses per-habit stats to avoid duplicating streak and total check-in calculations.
 */
export function calculateConsistencyStats(
  habits,
  completionsByDate,
  habitStatsById,
  todayDate = new Date()
) {
  const safeHabits = Array.isArray(habits) ? habits : [];
  if (
    safeHabits.length === 0 ||
    !(todayDate instanceof Date) ||
    Number.isNaN(todayDate.getTime())
  ) {
    return {
      sevenDayConsistencyPercent: 0,
      bestCurrentStreak: 0,
      allTimeLongestStreak: 0,
      totalCheckIns: 0,
      perfectDays: 0,
    };
  }

  const todayKey = getTodayKey(todayDate);
  const safeCompletions =
    completionsByDate &&
    typeof completionsByDate === 'object' &&
    !Array.isArray(completionsByDate)
      ? completionsByDate
      : {};

  // Derive streak peaks and total check-ins from already computed habit stats
  let bestCurrentStreak = 0;
  let allTimeLongestStreak = 0;
  let totalCheckIns = 0;

  for (const habit of safeHabits) {
    const stats =
      habitStatsById?.[habit.id] ??
      calculateHabitStats(habit, safeCompletions, todayDate);
    bestCurrentStreak = Math.max(bestCurrentStreak, stats.currentStreak);
    allTimeLongestStreak = Math.max(allTimeLongestStreak, stats.longestStreak);
    totalCheckIns += stats.totalCompletedDays;
  }

  // 7-day consistency rate (excludes pre-creation dates and uncompleted today slots)
  const lastSevenKeys = getLastNDaysKeys(7, todayDate);
  let evaluatedWindowHabitDays = 0;
  let completedWindowHabitDays = 0;

  for (const dateKey of lastSevenKeys) {
    const { activeHabits, completedCount } = getDayActivitySummary(
      safeHabits,
      safeCompletions,
      dateKey,
      todayKey
    );

    if (dateKey < todayKey) {
      evaluatedWindowHabitDays += activeHabits.length;
      completedWindowHabitDays += completedCount;
    } else if (dateKey === todayKey) {
      // Do not count today as missed: include today's completed habits cleanly
      evaluatedWindowHabitDays += completedCount;
      completedWindowHabitDays += completedCount;
    }
  }

  const sevenDayConsistencyPercent =
    evaluatedWindowHabitDays <= 0
      ? 0
      : Math.min(
          100,
          Math.round(
            (completedWindowHabitDays / evaluatedWindowHabitDays) * 100
          )
        );

  // Perfect days: valid dates (<= today) where every active habit was completed
  let perfectDays = 0;
  for (const dateKey of Object.keys(safeCompletions)) {
    if (!parseDateKey(dateKey) || dateKey > todayKey) continue;

    const { activeCount, completedCount } = getDayActivitySummary(
      safeHabits,
      safeCompletions,
      dateKey,
      todayKey
    );

    if (activeCount > 0 && completedCount === activeCount) {
      perfectDays += 1;
    }
  }

  return {
    sevenDayConsistencyPercent,
    bestCurrentStreak,
    allTimeLongestStreak,
    totalCheckIns,
    perfectDays,
  };
}
