import Badge from '../common/Badge';
import Button from '../common/Button';
import './HabitCard.css';

/**
 * Displays an individual habit with completion toggle, category badge,
 * and edit/delete actions.
 */
function HabitCard({ habit, isCompleted, onToggle, onEdit, onDelete }) {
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
