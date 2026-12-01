import { useState } from 'react';
import { Footer, Navbar } from './components';
import { NAV_ITEMS } from './constants/navigation';
import { HomePage, MyGardenPage, PlaceholderPage } from './pages';

const PLACEHOLDER_PAGES = {
  analytics: {
    title: 'Progress Analytics',
    badgeLabel: 'Analytics · Coming Next',
    description:
      'Track your consistency calmly with weekly summaries, habit completion trends, and gentle reflection insights.',
    plannedNotes: [
      'Aggregate daily and weekly completion metrics',
      'Visualize habit consistency over time',
      'Surface personal best streaks and focus patterns',
    ],
  },
  account: {
    title: 'Account & Sync',
    badgeLabel: 'Authentication · Coming Next',
    description:
      'Manage your Habit Garden profile, notification preferences, and cloud synchronization across desktop and mobile.',
    plannedNotes: [
      'Add user sign-up, sign-in, and session context',
      'Connect cloud database profiles and user settings',
      'Support theme and reminder preferences',
    ],
  },
};

function App() {
  const [activePage, setActivePage] = useState('home');

  const renderPage = () => {
    if (activePage === 'home') {
      return <HomePage onNavigate={setActivePage} />;
    }

    if (activePage === 'garden') {
      return <MyGardenPage />;
    }

    const pageConfig = PLACEHOLDER_PAGES[activePage];
    if (pageConfig) {
      return (
        <PlaceholderPage
          title={pageConfig.title}
          badgeLabel={pageConfig.badgeLabel}
          description={pageConfig.description}
          plannedNotes={pageConfig.plannedNotes}
          onBackHome={() => setActivePage('home')}
        />
      );
    }

    return <HomePage onNavigate={setActivePage} />;
  };

  return (
    <div className="app-shell">
      <Navbar
        navItems={NAV_ITEMS}
        activePage={activePage}
        onNavigate={setActivePage}
      />
      <main className="app-main">{renderPage()}</main>
      <Footer />
    </div>
  );
}

export default App;
