import Badge from '../common/Badge';
import Button from '../common/Button';
import './WelcomeBanner.css';

/**
 * Welcome header displaying greeting, current date, motivational message,
 * and a primary action to add a new habit.
 */
function WelcomeBanner({ greeting, displayDate, motivationalMessage, onAddHabit }) {
  return (
    <section className="welcome-banner" aria-labelledby="garden-welcome-heading">
      <div className="welcome-banner__content">
        <div className="welcome-banner__meta">
          <Badge tone="sage">My Garden</Badge>
          <span className="welcome-banner__date">{displayDate}</span>
        </div>
        <h1 id="garden-welcome-heading" className="welcome-banner__title">
          {greeting}, Gardener
        </h1>
        <p className="welcome-banner__message">{motivationalMessage}</p>
      </div>

      <div className="welcome-banner__actions">
        <Button variant="primary" size="lg" onClick={onAddHabit}>
          + Add Habit
        </Button>
      </div>
    </section>
  );
}

export default WelcomeBanner;
