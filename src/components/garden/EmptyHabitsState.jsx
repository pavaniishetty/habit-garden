import sproutLogo from '../../assets/sprout-logo.svg';
import Button from '../common/Button';
import './EmptyHabitsState.css';

/**
 * Empty state shown when there are no habits yet or no habits match a category filter.
 */
function EmptyHabitsState({
  hasAnyHabits,
  selectedCategory,
  onAddHabit,
  onResetFilter,
}) {
  return (
    <section className="empty-habits" aria-live="polite">
      <img
        src={sproutLogo}
        alt=""
        className="empty-habits__icon"
        width="56"
        height="56"
      />
      {hasAnyHabits ? (
        <>
          <h3 className="empty-habits__title">
            No habits in {selectedCategory}
          </h3>
          <p className="empty-habits__description">
            You do not have any habits under this category yet. View all
            categories or add a new {selectedCategory.toLowerCase()} habit.
          </p>
          <div className="empty-habits__actions">
            <Button variant="secondary" size="md" onClick={onResetFilter}>
              Show All Categories
            </Button>
            <Button variant="primary" size="md" onClick={onAddHabit}>
              + Add Habit
            </Button>
          </div>
        </>
      ) : (
        <>
          <h3 className="empty-habits__title">Your habit garden is ready</h3>
          <p className="empty-habits__description">
            Start with one or two simple daily habits—like drinking water,
            reading ten pages, or taking a short walk.
          </p>
          <div className="empty-habits__actions">
            <Button variant="primary" size="lg" onClick={onAddHabit}>
              Create Your First Habit
            </Button>
          </div>
        </>
      )}
    </section>
  );
}

export default EmptyHabitsState;
