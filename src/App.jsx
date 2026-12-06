import { useState } from 'react';
import { Footer, Navbar } from './components';
import { NAV_ITEMS } from './constants/navigation';
import {
  HomePage,
  MyGardenPage,
  PlaceholderPage,
  AnalyticsPage,
} from './pages';

const PLACEHOLDER_PAGES = {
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

    if (activePage === 'analytics') {
      return <AnalyticsPage />;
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
