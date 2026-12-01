import './ProgressSummary.css';

/**
 * Daily progress summary cards and visual completion bar.
 */
function ProgressSummary({
  totalHabits,
  completedCount,
  remainingCount,
  completionPercent,
}) {
  return (
    <section className="progress-summary" aria-labelledby="daily-progress-heading">
      <div className="progress-summary__header">
        <div>
          <h2 id="daily-progress-heading" className="progress-summary__title">
            Daily Progress
          </h2>
          <p className="progress-summary__subtitle">
            {totalHabits === 0
              ? 'Add habits to start tracking your daily progress.'
              : `${completedCount} of ${totalHabits} ${
                  totalHabits === 1 ? 'habit' : 'habits'
                } completed today`}
          </p>
        </div>
        <span className="progress-summary__percent">{completionPercent}%</span>
      </div>

      <div
        className="progress-summary__bar-track"
        role="progressbar"
        aria-label="Daily habit completion"
        aria-valuenow={completionPercent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="progress-summary__bar-fill"
          style={{ width: `${completionPercent}%` }}
        />
      </div>

      <div className="progress-summary__stats">
        <div className="progress-stat">
          <span className="progress-stat__label">Total Habits</span>
          <span className="progress-stat__value">{totalHabits}</span>
        </div>
        <div className="progress-stat progress-stat--sage">
          <span className="progress-stat__label">Completed</span>
          <span className="progress-stat__value">{completedCount}</span>
        </div>
        <div className="progress-stat progress-stat--cream">
          <span className="progress-stat__label">Remaining</span>
          <span className="progress-stat__value">{remainingCount}</span>
        </div>
      </div>
    </section>
  );
}

export default ProgressSummary;
