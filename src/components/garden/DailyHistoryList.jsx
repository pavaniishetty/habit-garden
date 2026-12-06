import { useMemo, useState } from 'react';
import { getTodayKey } from '../../utils/habitHelpers';
import {
  getDayActivitySummary,
  getLastNDaysKeys,
  parseDateKey,
} from '../../utils/streakHelpers';
import Badge from '../common/Badge';
import './DailyHistoryList.css';

const HISTORY_DAYS_COUNT = 14;

const STATUS_BADGE_TONE = {
  complete: 'sage',
  partial: 'cream',
  'in-progress': 'outline',
  missed: 'cream',
  inactive: 'cream',
};

function buildHistoryEntries(habits, completionsByDate, currentDate) {
  const todayKey = getTodayKey(currentDate);
  const recentKeysNewestFirst = getLastNDaysKeys(
    HISTORY_DAYS_COUNT,
    currentDate
  ).reverse();

  const safeHabits = Array.isArray(habits) ? habits : [];
  const safeCompletions =
    completionsByDate &&
    typeof completionsByDate === 'object' &&
    !Array.isArray(completionsByDate)
      ? completionsByDate
      : {};

  return recentKeysNewestFirst.map((dateKey) => {
    const parsedDate = parseDateKey(dateKey);
    const weekday = parsedDate
      ? parsedDate.toLocaleDateString(undefined, { weekday: 'short' })
      : '';
    const dateLabel = parsedDate
      ? parsedDate.toLocaleDateString(undefined, {
          month: 'short',
          day: 'numeric',
        })
      : dateKey;

    const isToday = dateKey === todayKey;

    const { activeHabits, activeCount, completedCount, completedIdSet } =
      getDayActivitySummary(safeHabits, safeCompletions, dateKey, todayKey);

    const completedHabits = activeHabits.filter((habit) =>
      completedIdSet.has(habit.id)
    );
    const uncompletedHabits = activeHabits.filter(
      (habit) => !completedIdSet.has(habit.id)
    );

    // Missed habits only apply to days strictly before today
    const missedHabits = isToday ? [] : uncompletedHabits;
    const pendingHabits = isToday ? uncompletedHabits : [];

    const completionPercent =
      activeCount === 0 ? 0 : Math.round((completedCount / activeCount) * 100);

    let status = 'inactive';
    let statusLabel = 'No active habits';

    if (activeCount === 0) {
      status = 'inactive';
      statusLabel = 'No active habits';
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
      dateLabel,
      isToday,
      activeCount,
      completedCount,
      completionPercent,
      completedHabits,
      missedHabits,
      pendingHabits,
      status,
      statusLabel,
    };
  });
}

/**
 * Expandable 14-day daily completion history with missed-day tracking.
 */
function DailyHistoryList({
  habits = [],
  completionsByDate = {},
  currentDate,
}) {
  const [fallbackDate] = useState(() => new Date());
  const effectiveDate = currentDate ?? fallbackDate;
  const [expandedKeys, setExpandedKeys] = useState(() => ({}));

  const entries = useMemo(
    () => buildHistoryEntries(habits, completionsByDate, effectiveDate),
    [habits, completionsByDate, effectiveDate]
  );

  const missedDaysInWindow = entries.filter(
    (entry) => !entry.isToday && entry.missedHabits.length > 0
  ).length;

  const totalMissedHabitsInWindow = entries.reduce(
    (sum, entry) => sum + entry.missedHabits.length,
    0
  );

  const toggleRow = (dateKey) => {
    setExpandedKeys((prev) => ({
      ...prev,
      [dateKey]: !prev[dateKey],
    }));
  };

  return (
    <section
      className="daily-history"
      aria-labelledby="daily-history-heading"
    >
      <div className="daily-history__header">
        <div>
          <h2 id="daily-history-heading" className="daily-history__title">
            Daily Completion History
          </h2>
          <p className="daily-history__subtitle">
            {habits.length === 0
              ? 'Your 14-day history and missed-day log will appear once you add habits.'
              : missedDaysInWindow === 0
                ? 'Last 14 days · No missed habits in the past days tracked.'
                : `Last 14 days · ${missedDaysInWindow} ${
                    missedDaysInWindow === 1 ? 'day' : 'days'
                  } with missed habits (${totalMissedHabitsInWindow} missed ${
                    totalMissedHabitsInWindow === 1 ? 'check-in' : 'check-ins'
                  })`}
          </p>
        </div>

        <Badge tone="sage">Last 14 Days</Badge>
      </div>

      {habits.length === 0 ? (
        <div className="daily-history__empty">
          <p className="daily-history__empty-text">
            No habit history to display yet. Create a habit below to start
            recording your daily check-ins.
          </p>
        </div>
      ) : (
        <ul className="daily-history__list">
          {entries.map((entry) => {
            const isExpanded = Boolean(expandedKeys[entry.dateKey]);
            const panelId = `history-details-${entry.dateKey}`;

            return (
              <li
                key={entry.dateKey}
                className={`history-row history-row--${entry.status} ${
                  entry.isToday ? 'history-row--today' : ''
                }`}
              >
                <button
                  type="button"
                  className="history-row__trigger"
                  onClick={() => toggleRow(entry.dateKey)}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                >
                  <div className="history-row__date-group">
                    <span className="history-row__weekday">
                      {entry.weekday}
                    </span>
                    <span className="history-row__date">{entry.dateLabel}</span>
                    {entry.isToday && (
                      <span className="history-row__today-tag">Today</span>
                    )}
                  </div>

                  <div className="history-row__metrics">
                    <span className="history-row__count">
                      {entry.activeCount === 0
                        ? '0 / 0 active'
                        : `${entry.completedCount} / ${entry.activeCount} done`}
                    </span>

                    <span className="history-row__percent">
                      {entry.completionPercent}%
                    </span>

                    {!entry.isToday && entry.missedHabits.length > 0 && (
                      <span className="history-row__missed-pill">
                        {entry.missedHabits.length} missed
                      </span>
                    )}

                    <Badge tone={STATUS_BADGE_TONE[entry.status]}>
                      {entry.statusLabel}
                    </Badge>

                    <span
                      className={`history-row__chevron ${
                        isExpanded ? 'history-row__chevron--open' : ''
                      }`}
                      aria-hidden="true"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </span>
                  </div>
                </button>

                {isExpanded && (
                  <div id={panelId} className="history-row__details">
                    {entry.activeCount === 0 ? (
                      <p className="history-row__empty-note">
                        No habits existed on this date yet.
                      </p>
                    ) : (
                      <div className="history-row__columns">
                        <div className="history-detail-group">
                          <h3 className="history-detail-group__title">
                            Completed ({entry.completedHabits.length})
                          </h3>
                          {entry.completedHabits.length === 0 ? (
                            <p className="history-detail-group__empty">
                              No habits completed on this date.
                            </p>
                          ) : (
                            <ul className="history-detail-group__list">
                              {entry.completedHabits.map((habit) => (
                                <li
                                  key={habit.id}
                                  className="history-habit-pill history-habit-pill--completed"
                                >
                                  <span aria-hidden="true">✓</span>
                                  <span>{habit.name}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        {entry.isToday ? (
                          <div className="history-detail-group">
                            <h3 className="history-detail-group__title">
                              Remaining Today ({entry.pendingHabits.length})
                            </h3>
                            {entry.pendingHabits.length === 0 ? (
                              <p className="history-detail-group__empty">
                                All active habits completed for today!
                              </p>
                            ) : (
                              <ul className="history-detail-group__list">
                                {entry.pendingHabits.map((habit) => (
                                  <li
                                    key={habit.id}
                                    className="history-habit-pill history-habit-pill--pending"
                                  >
                                    <span aria-hidden="true">○</span>
                                    <span>{habit.name}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        ) : (
                          <div className="history-detail-group">
                            <h3 className="history-detail-group__title">
                              Missed ({entry.missedHabits.length})
                            </h3>
                            {entry.missedHabits.length === 0 ? (
                              <p className="history-detail-group__empty">
                                No missed habits—every active habit was
                                completed.
                              </p>
                            ) : (
                              <ul className="history-detail-group__list">
                                {entry.missedHabits.map((habit) => (
                                  <li
                                    key={habit.id}
                                    className="history-habit-pill history-habit-pill--missed"
                                  >
                                    <span aria-hidden="true">✕</span>
                                    <span>{habit.name}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default DailyHistoryList;
