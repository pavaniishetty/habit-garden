import { useMemo, useState } from 'react';
import { getTodayKey } from '../../utils/habitHelpers';
import {
  getDayActivitySummary,
  getLastNDaysKeys,
  parseDateKey,
} from '../../utils/streakHelpers';
import Badge from '../common/Badge';
import './WeeklyActivityCalendar.css';

const LEGEND_ITEMS = [
  { key: 'complete', label: 'Complete' },
  { key: 'partial', label: 'Partial' },
  { key: 'missed', label: 'Missed' },
  { key: 'inactive', label: 'Inactive' },
  { key: 'today', label: 'Today (In progress)' },
];

function buildWeeklyActivity(habits, completionsByDate, currentDate) {
  const todayKey = getTodayKey(currentDate);
  const lastSevenKeys = getLastNDaysKeys(7, currentDate);
  const safeHabits = Array.isArray(habits) ? habits : [];
  const safeCompletions =
    completionsByDate &&
    typeof completionsByDate === 'object' &&
    !Array.isArray(completionsByDate)
      ? completionsByDate
      : {};

  return lastSevenKeys.map((dateKey) => {
    const parsedDate = parseDateKey(dateKey);
    const weekday = parsedDate
      ? parsedDate.toLocaleDateString(undefined, { weekday: 'short' })
      : '';
    const dayNumber = parsedDate ? parsedDate.getDate() : '';
    const fullDateLabel = parsedDate
      ? parsedDate.toLocaleDateString(undefined, {
          weekday: 'long',
          month: 'short',
          day: 'numeric',
        })
      : dateKey;

    const isToday = dateKey === todayKey;
    const { activeCount, completedCount } = getDayActivitySummary(
      safeHabits,
      safeCompletions,
      dateKey,
      todayKey
    );

    let status = 'inactive';
    let statusLabel = 'Inactive';

    if (activeCount === 0) {
      status = 'inactive';
      statusLabel = 'Inactive';
    } else if (completedCount === activeCount) {
      status = 'complete';
      statusLabel = 'Complete';
    } else if (completedCount > 0) {
      status = 'partial';
      statusLabel = 'Partial';
    } else if (isToday) {
      status = 'in-progress';
      statusLabel = 'In progress';
    } else {
      status = 'missed';
      statusLabel = 'Missed';
    }

    return {
      dateKey,
      weekday,
      dayNumber,
      fullDateLabel,
      isToday,
      activeCount,
      completedCount,
      status,
      statusLabel,
    };
  });
}

/**
 * Responsive seven-day habit activity calendar showing daily completion status.
 */
function WeeklyActivityCalendar({
  habits = [],
  completionsByDate = {},
  currentDate,
}) {
  const [fallbackDate] = useState(() => new Date());
  const effectiveDate = currentDate ?? fallbackDate;

  const days = useMemo(
    () => buildWeeklyActivity(habits, completionsByDate, effectiveDate),
    [habits, completionsByDate, effectiveDate]
  );

  const completeDaysCount = days.filter(
    (day) => day.status === 'complete'
  ).length;

  return (
    <section
      className="weekly-calendar"
      aria-labelledby="weekly-calendar-heading"
    >
      <div className="weekly-calendar__header">
        <div>
          <h2 id="weekly-calendar-heading" className="weekly-calendar__title">
            7-Day Activity Calendar
          </h2>
          <p className="weekly-calendar__subtitle">
            {habits.length === 0
              ? 'Add habits to see your daily consistency across the past week.'
              : `${completeDaysCount} of 7 days with all active habits completed`}
          </p>
        </div>

        <Badge tone="sage">Last 7 Days</Badge>
      </div>

      <ol className="weekly-calendar__grid" aria-label="Last seven days">
        {days.map((day) => {
          const ariaDescription = day.activeCount === 0
            ? `${day.fullDateLabel}${day.isToday ? ' (Today)' : ''}: No active habits yet, Inactive`
            : `${day.fullDateLabel}${day.isToday ? ' (Today)' : ''}: ${day.completedCount} of ${day.activeCount} habits completed, ${day.statusLabel}`;

          return (
            <li
              key={day.dateKey}
              className={`calendar-day calendar-day--${day.status} ${
                day.isToday ? 'calendar-day--today' : ''
              }`}
              aria-label={ariaDescription}
            >
              <div className="calendar-day__top">
                <span className="calendar-day__weekday">{day.weekday}</span>
                {day.isToday && (
                  <span className="calendar-day__today-tag">Today</span>
                )}
              </div>

              <span className="calendar-day__number">{day.dayNumber}</span>

              <div className="calendar-day__status-row">
                <span
                  className={`calendar-day__dot calendar-day__dot--${day.status}`}
                  aria-hidden="true"
                />
                <span className="calendar-day__status-text">
                  {day.statusLabel}
                </span>
              </div>

              <span className="calendar-day__ratio">
                {day.activeCount === 0
                  ? '—'
                  : `${day.completedCount} / ${day.activeCount}`}
              </span>
            </li>
          );
        })}
      </ol>

      <ul className="weekly-calendar__legend" aria-label="Calendar status legend">
        {LEGEND_ITEMS.map((item) => (
          <li key={item.key} className="weekly-calendar__legend-item">
            <span
              className={`weekly-calendar__legend-swatch weekly-calendar__legend-swatch--${item.key}`}
              aria-hidden="true"
            />
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default WeeklyActivityCalendar;
