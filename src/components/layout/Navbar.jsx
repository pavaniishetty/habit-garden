import { useState } from 'react';
import sproutLogo from '../../assets/sprout-logo.svg';
import Button from '../common/Button';
import PageContainer from './PageContainer';
import './Navbar.css';

/**
 * Responsive application header with desktop links and mobile toggle menu.
 */
function Navbar({ navItems, activePage, onNavigate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSelectPage = (pageId) => {
    onNavigate(pageId);
    setIsMenuOpen(false);
  };

  return (
    <header className="navbar">
      <PageContainer className="navbar__inner">
        <button
          type="button"
          className="navbar__brand"
          onClick={() => handleSelectPage('home')}
        >
          <img
            src={sproutLogo}
            alt="Habit Garden logo"
            className="navbar__logo"
            width="36"
            height="36"
          />
          <span className="navbar__brand-name">Habit Garden</span>
        </button>

        {/* Desktop navigation */}
        <nav className="navbar__nav" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = item.id === activePage;
            return (
              <button
                key={item.id}
                type="button"
                className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                onClick={() => handleSelectPage(item.id)}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="navbar__actions">
          <Button
            variant="primary"
            size="sm"
            onClick={() => handleSelectPage('account')}
          >
            Sign In
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="navbar__toggle"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {isMenuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </>
            )}
          </svg>
        </button>
      </PageContainer>

      {/* Mobile navigation drawer */}
      {isMenuOpen && (
        <nav className="navbar__mobile-menu" aria-label="Mobile navigation">
          <PageContainer className="navbar__mobile-inner">
            {navItems.map((item) => {
              const isActive = item.id === activePage;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`navbar__mobile-link ${
                    isActive ? 'navbar__mobile-link--active' : ''
                  }`}
                  onClick={() => handleSelectPage(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </button>
              );
            })}
            <Button
              variant="primary"
              size="md"
              className="navbar__mobile-cta"
              onClick={() => handleSelectPage('account')}
            >
              Sign In
            </Button>
          </PageContainer>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
