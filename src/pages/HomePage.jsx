import gardenHero from '../assets/garden-hero.svg';
import { Badge, Button, Card, PageContainer } from '../components';
import './HomePage.css';

const PLATFORM_MODULES = [
  {
    id: 'gamification',
    title: 'Gamified Garden',
    subtitle: 'Visual growth & rewards',
    badge: 'Planned',
    description:
      'Cultivate virtual plants, unlock botanical themes, and earn growth milestones as daily routines take root.',
    targetPage: 'garden',
  },
  {
    id: 'analytics',
    title: 'Progress Analytics',
    subtitle: 'Consistency insights',
    badge: 'Planned',
    description:
      'Review weekly trends, completion rates, and reflection summaries designed to keep momentum calm and clear.',
    targetPage: 'analytics',
  },
  {
    id: 'database',
    title: 'Database Integration',
    subtitle: 'Reliable persistence',
    badge: 'Architecture Ready',
    description:
      'Structured services layer ready to connect with a backend API, Supabase, or Firebase for real-time syncing.',
    targetPage: 'garden',
  },
  {
    id: 'authentication',
    title: 'User Authentication',
    subtitle: 'Private personal spaces',
    badge: 'Architecture Ready',
    description:
      'Dedicated account view prepared for sign-in, profile preferences, and protected user garden data.',
    targetPage: 'account',
  },
];

/**
 * Landing / Home page introducing Habit Garden and its modular structure.
 */
function HomePage({ onNavigate }) {
  return (
    <div className="home-page">
      <PageContainer>
        {/* Hero Section */}
        <section className="hero">
          <div className="hero__content">
            <Badge tone="sage">Habit Garden · Starter Foundation</Badge>
            <h1 className="hero__title">
              Cultivate calm, consistent habits in your own digital garden.
            </h1>
            <p className="hero__description">
              Habit Garden is a gamified habit tracking and productivity platform
              designed with gentle visuals and modular architecture—ready to grow
              with authentication, cloud storage, analytics, and garden rewards.
            </p>
            <div className="hero__actions">
              <Button
                variant="primary"
                size="lg"
                onClick={() => onNavigate('garden')}
              >
                Preview Garden Space
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => onNavigate('analytics')}
              >
                Explore Roadmap
              </Button>
            </div>
          </div>

          <div className="hero__visual">
            <img
              src={gardenHero}
              alt="Minimal sage green plants growing in a calm cream garden illustration"
              className="hero__image"
            />
          </div>
        </section>

        {/* Modular Architecture Overview */}
        <section className="modules" aria-labelledby="modules-heading">
          <div className="modules__header">
            <h2 id="modules-heading" className="modules__title">
              Built to expand cleanly
            </h2>
            <p className="modules__subtitle">
              Each core capability has its own clean boundary so new features can
              be added without cluttering existing code.
            </p>
          </div>

          <div className="modules__grid">
            {PLATFORM_MODULES.map((module) => (
              <Card
                key={module.id}
                title={module.title}
                subtitle={module.subtitle}
                badge={module.badge}
                footer={
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onNavigate(module.targetPage)}
                  >
                    Open placeholder →
                  </Button>
                }
              >
                <p>{module.description}</p>
              </Card>
            ))}
          </div>
        </section>
      </PageContainer>
    </div>
  );
}

export default HomePage;
