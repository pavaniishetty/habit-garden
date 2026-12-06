import { useMemo, useState } from 'react';
import { calculateConsistencyStats } from '../../utils/streakHelpers';
import Badge from '../common/Badge';
import './ConsistencyStats.css';

function formatDays(count) {
  return `${count} ${count === 1 ? 'day' : 'days'}`;
}

/**
 * Displays high-level habit consistency and streak statistics for My Garden.
 */
function ConsistencyStats({
  habits = [],
  completionsByDate = {},
  habitStatsById = {},
  currentDate,
}) {
  const [fallbackDate] = useState(() => new Date());
  const effectiveDate = currentDate ?? fallbackDate;

  const stats = useMemo(
    () =>
      calculateConsistencyStats(
        habits,
        completionsByDate,
        habitStatsById,
        effectiveDate
      ),
    [habits, completionsByDate, habitStatsById, effectiveDate]
  );

  const items = [
    {
      id: 'consistency-rate',
      icon: '🌱',
      label: '7-Day Consistency',
      value: `${stats.sevenDayConsistencyPercent}%`,
      note: 'Last 7 active days',
      tone: 'sage',
    },
    {
      id: 'best-current-streak',
      icon: '🔥',
      label: 'Best Current Streak',
      value: formatDays(stats.bestCurrentStreak),
      note: 'Highest active run',
      tone: 'default',
    },
    {
      id: 'longest-streak',
      icon: '🏆',
      label: 'All-Time Longest',
      value: formatDays(stats.allTimeLongestStreak),
      note: 'Personal streak record',
      tone: 'cream',
    },
    {
      id: 'total-check-ins',
      icon: '✓',
      label: 'Total Check-ins',
      value: String(stats.totalCheckIns),
      note: 'Completed habit-days',
      tone: 'default',
    },
    {
      id: 'perfect-days',
      icon: '✨',
      label: 'Perfect Days',
      value: formatDays(stats.perfectDays),
      note: 'All active habits done',
      tone: 'sage',
    },
  ];

  return (
    <section
      className="consistency-stats"
      aria-labelledby="consistency-stats-heading"
    >
      <div className="consistency-stats__header">
        <div>
          <h2 id="consistency-stats-heading" className="consistency-stats__title">
            Consistency Statistics
          </h2>
          <p className="consistency-stats__subtitle">
            {habits.length === 0
              ? 'Your consistency highlights will appear once you add habits.'
              : 'Overall momentum across your tracked habits and daily check-ins.'}
          </p>
        </div>

        <Badge tone="cream">Overview</Badge>
      </div>

      <dl className="consistency-stats__grid">
        {items.map((item) => (
          <div
            key={item.id}
            className={`consistency-stat consistency-stat--${item.tone}`}
          >
            <dt className="consistency-stat__label">
              <span className="consistency-stat__icon" aria-hidden="true">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </dt>
            <dd className="consistency-stat__value">{item.value}</dd>
            <dd className="consistency-stat__note">{item.note}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default ConsistencyStats;
