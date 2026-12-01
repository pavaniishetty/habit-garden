import Badge from './Badge';
import './Card.css';

/**
 * Reusable Card container for grouping related content.
 */
function Card({
  children,
  title,
  subtitle,
  badge,
  footer,
  variant = 'default',
  className = '',
}) {
  const classes = ['card', `card--${variant}`, className]
    .filter(Boolean)
    .join(' ');

  const hasHeader = title || subtitle || badge;

  return (
    <article className={classes}>
      {hasHeader && (
        <header className="card__header">
          <div className="card__title-group">
            {title && <h3 className="card__title">{title}</h3>}
            {subtitle && <p className="card__subtitle">{subtitle}</p>}
          </div>
          {badge && <Badge>{badge}</Badge>}
        </header>
      )}

      {children && <div className="card__body">{children}</div>}

      {footer && <footer className="card__footer">{footer}</footer>}
    </article>
  );
}

export default Card;
