import './Badge.css';

/**
 * Reusable Badge component for status labels and category tags.
 */
function Badge({ children, tone = 'sage', className = '' }) {
  const classes = ['badge', `badge--${tone}`, className]
    .filter(Boolean)
    .join(' ');

  return <span className={classes}>{children}</span>;
}

export default Badge;
