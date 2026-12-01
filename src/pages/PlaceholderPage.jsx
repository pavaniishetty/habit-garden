import { Badge, Button, Card, PageContainer } from '../components';
import './PlaceholderPage.css';

/**
 * Reusable placeholder view for upcoming platform sections
 * (My Garden, Analytics, Account).
 */
function PlaceholderPage({
  title,
  badgeLabel,
  description,
  plannedNotes = [],
  onBackHome,
}) {
  return (
    <div className="placeholder-page">
      <PageContainer>
        <Card variant="default" className="placeholder-page__card">
          <div className="placeholder-page__top">
            <Badge tone="sage">{badgeLabel}</Badge>
            <h1 className="placeholder-page__title">{title}</h1>
            <p className="placeholder-page__description">{description}</p>
          </div>

          {plannedNotes.length > 0 && (
            <div className="placeholder-page__notes">
              <h2 className="placeholder-page__notes-heading">
                Ready for future implementation:
              </h2>
              <ul className="placeholder-page__list">
                {plannedNotes.map((note) => (
                  <li key={note} className="placeholder-page__list-item">
                    <span className="placeholder-page__dot" aria-hidden="true" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="placeholder-page__actions">
            <Button variant="primary" size="md" onClick={onBackHome}>
              Back to Home
            </Button>
          </div>
        </Card>
      </PageContainer>
    </div>
  );
}

export default PlaceholderPage;
