import './FeedbackBanner.css';

/**
 * Reusable accessible status/alert banner for user feedback.
 */
function FeedbackBanner({ feedback, onDismiss }) {
  if (!feedback) return null;

  const isError = feedback.type === 'error';

  return (
    <div
      className={`feedback-banner feedback-banner--${isError ? 'error' : 'success'}`}
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
    >
      <div className="feedback-banner__content">
        <span className="feedback-banner__icon" aria-hidden="true">
          {isError ? '!' : '✓'}
        </span>
        <p className="feedback-banner__message">{feedback.message}</p>
      </div>
      {onDismiss && (
        <button
          type="button"
          className="feedback-banner__dismiss"
          onClick={onDismiss}
          aria-label="Dismiss notification"
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default FeedbackBanner;
