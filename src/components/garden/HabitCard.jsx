import Badge from '../common/Badge';
import Button from '../common/Button';
import './HabitCard.css';

function formatDays(count) {
  return `${count} ${count === 1 ? 'day' : 'days'}`;
}

/**
 * Displays an individual habit with completion toggle, category badge,
 * streak/consistency stats, and edit/delete actions.
 */
function HabitCard({ habit, isCompleted, stats, onToggle, onEdit, onDelete }) {
  const {
    currentStreak = 0,
    longestStreak = 0,
    consistencyPercent = 0,
  } = stats ?? {};

  return (
    <article
      className={`habit-card ${isCompleted ? 'habit-card--completed' : ''}`}
    >
      <div className="habit-card__top">
        <button
          type="button"
          className={`habit-card__check ${
            isCompleted ? 'habit-card__check--active' : ''
          }`}
          onClick={() => onToggle(habit.id)}
          aria-pressed={isCompleted}
          aria-label={
            isCompleted
              ? `Mark "${habit.name}" as incomplete`
              : `Mark "${habit.name}" as completed`
          }
        >
          <span className="habit-card__check-box" aria-hidden="true">
            {isCompleted && (
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            )}
          </span>
          <span className="habit-card__check-text">
            {isCompleted ? 'Completed' : 'Mark complete'}
          </span>
        </button>

        <Badge tone={isCompleted ? 'sage' : 'cream'}>{habit.category}</Badge>
      </div>

      <div className="habit-card__body">
        <h3 className="habit-card__title">{habit.name}</h3>
        {habit.description ? (
          <p className="habit-card__description">{habit.description}</p>
        ) : (
          <p className="habit-card__description habit-card__description--empty">
            No description added.
          </p>
        )}
      </div>

      <dl
        className="habit-card__stats"
        aria-label={`Streak and consistency for ${habit.name}`}
      >
        <div
          className={`habit-card__stat ${
            currentStreak > 0 ? 'habit-card__stat--active' : ''
          }`}
        >
          <dt className="habit-card__stat-label">
            <span aria-hidden="true">🔥</span> Current
          </dt>
          <dd className="habit-card__stat-value">
            {formatDays(currentStreak)}
          </dd>
        </div>

        <div className="habit-card__stat">
          <dt className="habit-card__stat-label">
            <span aria-hidden="true">🏆</span> Longest
          </dt>
          <dd className="habit-card__stat-value">
            {formatDays(longestStreak)}
          </dd>
        </div>

        <div className="habit-card__stat">
          <dt className="habit-card__stat-label">Consistency</dt>
          <dd className="habit-card__stat-value">{consistencyPercent}%</dd>
        </div>
      </dl>

      <footer className="habit-card__footer">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onEdit(habit)}
          aria-label={`Edit "${habit.name}"`}
        >
          Edit
        </Button>
        <Button
          variant="danger-ghost"
          size="sm"
          onClick={() => onDelete(habit)}
          aria-label={`Delete "${habit.name}"`}
        >
          Delete
        </Button>
      </footer>
    </article>
  );
}

export default HabitCard;
