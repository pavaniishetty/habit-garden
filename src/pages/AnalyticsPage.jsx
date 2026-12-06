import { useMemo, useState } from 'react';
import { Badge } from '../components';
import { STORAGE_KEYS } from '../constants/habits';
import {
  getTodayKey,
  loadFromStorage,
} from '../utils/habitHelpers';
import {
  calculateHabitStats,
  getDayActivitySummary,
  getLastNDaysKeys,
  parseDateKey,
} from '../utils/streakHelpers';
import './AnalyticsPage.css';

function loadHabits() {
  const stored = loadFromStorage(STORAGE_KEYS.HABITS, []);
  return Array.isArray(stored) ? stored : [];
}

function loadCompletions() {
  const stored = loadFromStorage(STORAGE_KEYS.COMPLETIONS, {});
  return stored && typeof stored === 'object' && !Array.isArray(stored)
    ? stored
    : {};
}

function calculatePeriodRate(habits, completions, days, currentDate) {
  const todayKey = getTodayKey(currentDate);
  const dateKeys = getLastNDaysKeys(days, currentDate);

  let totalPossible = 0;
  let totalCompleted = 0;

  dateKeys.forEach((dateKey) => {
    const summary = getDayActivitySummary(
      habits,
      completions,
      dateKey,
      todayKey
    );

    totalPossible += summary.activeCount;
    totalCompleted += summary.completedCount;
  });

  return totalPossible === 0
    ? 0
    : Math.round((totalCompleted / totalPossible) * 100);
}

function AnalyticsPage() {
  const [currentDate] = useState(() => new Date());
  const [habits] = useState(loadHabits);
  const [completionsByDate] = useState(loadCompletions);

  const todayKey = getTodayKey(currentDate);

  const analytics = useMemo(() => {
    const safeHabits = habits.filter(
      (habit) => habit && habit.id
    );

    const habitStats = safeHabits.map((habit) => ({
      habit,
      ...calculateHabitStats(habit, completionsByDate, currentDate),
    }));

    const weeklyKeys = getLastNDaysKeys(7, currentDate);

    const weeklyActivity = weeklyKeys.map((dateKey) => {
      const date = parseDateKey(dateKey);

      const summary = getDayActivitySummary(
        safeHabits,
        completionsByDate,
        dateKey,
        todayKey
      );

      return {
        dateKey,
        day: date
          ? date.toLocaleDateString(undefined, { weekday: 'short' })
          : '',
        completed: summary.completedCount,
        total: summary.activeCount,
        isToday: dateKey === todayKey,
      };
    });

    const validDateKeys = Object.keys(completionsByDate)
      .filter((dateKey) => {
        const parsedDate = parseDateKey(dateKey);
        return parsedDate && dateKey <= todayKey;
      });

    const totalCheckIns = validDateKeys.reduce((total, dateKey) => {
      const summary = getDayActivitySummary(
        safeHabits,
        completionsByDate,
        dateKey,
        todayKey
      );

      return total + summary.completedCount;
    }, 0);

    const sortedHabits = [...habitStats].sort(
      (a, b) => b.totalCompletedDays - a.totalCompletedDays
    );

    const bestHabit = sortedHabits.length > 0 && sortedHabits[0].totalCompletedDays > 0
      ? sortedHabits[0]
      : null;

    return {
      sevenDayRate: calculatePeriodRate(
        safeHabits,
        completionsByDate,
        7,
        currentDate
      ),
      thirtyDayRate: calculatePeriodRate(
        safeHabits,
        completionsByDate,
        30,
        currentDate
      ),
      totalCheckIns,
      bestHabit,
      habitStats: sortedHabits,
      weeklyActivity,
    };
  }, [habits, completionsByDate, currentDate, todayKey]);

  const maxWeeklyCount = Math.max(
    1,
    ...analytics.weeklyActivity.map((day) => day.completed)
  );

  return (
    <main className="analytics-page">
      <header className="analytics-header">
        <div>
          <Badge tone="sage">Your Progress</Badge>
          <h1 className="analytics-header__title">
            Progress Analytics
          </h1>
          <p className="analytics-header__description">
            A closer look at your consistency, habits, and growth.
          </p>
        </div>
      </header>

      {habits.length === 0 ? (
        <section className="analytics-empty">
          <span className="analytics-empty__icon" aria-hidden="true">
            🌱
          </span>
          <h2>Your garden is waiting to grow</h2>
          <p>
            Add your first habit in My Garden to start seeing your
            progress analytics here.
          </p>
        </section>
      ) : (
        <>
          <section
            className="analytics-overview"
            aria-label="Progress overview"
          >
            <article className="analytics-stat-card analytics-stat-card--sage">
              <span className="analytics-stat-card__label">
                7-Day Completion
              </span>
              <strong className="analytics-stat-card__value">
                {analytics.sevenDayRate}%
              </strong>
              <span className="analytics-stat-card__note">
                Last 7 days
              </span>
            </article>

            <article className="analytics-stat-card analytics-stat-card--cream">
              <span className="analytics-stat-card__label">
                30-Day Completion
              </span>
              <strong className="analytics-stat-card__value">
                {analytics.thirtyDayRate}%
              </strong>
              <span className="analytics-stat-card__note">
                Last 30 days
              </span>
            </article>

            <article className="analytics-stat-card">
              <span className="analytics-stat-card__label">
                Total Check-ins
              </span>
              <strong className="analytics-stat-card__value">
                {analytics.totalCheckIns}
              </strong>
              <span className="analytics-stat-card__note">
                Completed habit-days
              </span>
            </article>

            <article className="analytics-stat-card analytics-stat-card--highlight">
              <span className="analytics-stat-card__label">
                Best Performing Habit
              </span>
              <strong className="analytics-stat-card__value analytics-stat-card__value--name">
                {analytics.bestHabit
                  ? analytics.bestHabit.habit.name
                  : 'Not yet available'}
              </strong>
              <span className="analytics-stat-card__note">
                {analytics.bestHabit
                  ? `${analytics.bestHabit.totalCompletedDays} completed days`
                  : 'Complete habits to set a record'}
              </span>
            </article>
          </section>

          <section
            className="analytics-panel"
            aria-labelledby="weekly-activity-heading"
          >
            <div className="analytics-panel__header">
              <div>
                <h2 id="weekly-activity-heading">
                  Weekly Activity
                </h2>
                <p>
                  Your completed habits over the last seven days.
                </p>
              </div>
              <Badge tone="sage">Last 7 Days</Badge>
            </div>

            <div
              className="analytics-chart"
              role="img"
              aria-label="Bar chart showing daily completed habits for the last seven days"
            >
              {analytics.weeklyActivity.map((day) => (
                <div
                  className="analytics-chart__column"
                  key={day.dateKey}
                  title={`${day.day}: ${day.completed} of ${day.total} habits completed`}
                >
                  <span className="analytics-chart__count">
                    {day.completed}
                  </span>

                  <div className="analytics-chart__bar-area">
                    <div
                      className={`analytics-chart__bar ${
                        day.isToday ? 'analytics-chart__bar--today' : ''
                      }`}
                      style={{
                        height: `${(day.completed / maxWeeklyCount) * 100}%`,
                      }}
                    />
                  </div>

                  <span
                    className={`analytics-chart__day ${
                      day.isToday ? 'analytics-chart__day--today' : ''
                    }`}
                  >
                    {day.day}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section
            className="analytics-panel"
            aria-labelledby="habit-performance-heading"
          >
            <div className="analytics-panel__header">
              <div>
                <h2 id="habit-performance-heading">
                  Habit Performance
                </h2>
                <p>
                  See how consistently each habit is progressing.
                </p>
              </div>
              <Badge tone="cream">
                {analytics.habitStats.length} Habits
              </Badge>
            </div>

            <div className="analytics-habits">
              {analytics.habitStats.map((item) => (
                <article
                  className="analytics-habit"
                  key={item.habit.id}
                >
                  <div className="analytics-habit__details">
                    <div>
                      <h3>{item.habit.name}</h3>
                      <span className="analytics-habit__category">
                        {item.habit.category || 'Uncategorized'}
                      </span>
                    </div>

                    <span className="analytics-habit__completed">
                      {item.totalCompletedDays} completed days
                    </span>
                  </div>

                  <div className="analytics-habit__progress">
                    <div
                      className="analytics-habit__track"
                      role="progressbar"
                      aria-label={`${item.habit.name} completion consistency`}
                      aria-valuenow={item.consistencyPercent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="analytics-habit__fill"
                        style={{
                          width: `${item.consistencyPercent}%`,
                        }}
                      />
                    </div>

                    <span>{item.consistencyPercent}%</span>
                  </div>

                  <div className="analytics-habit__footer">
                    <span>
                      🔥 {item.currentStreak} day current streak
                    </span>
                    <span>
                      Longest: {item.longestStreak} days
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}

export default AnalyticsPage;