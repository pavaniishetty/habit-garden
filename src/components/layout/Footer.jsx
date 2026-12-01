import PageContainer from './PageContainer';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Minimal application footer.
 */
function Footer() {
  return (
    <footer className="footer">
      <PageContainer className="footer__inner">
        <p className="footer__brand">
          <strong>Habit Garden</strong> — Grow consistency, one small habit at a time.
        </p>
        <p className="footer__meta">
          © {CURRENT_YEAR} Habit Garden · Foundation Build
        </p>
      </PageContainer>
    </footer>
  );
}

export default Footer;
