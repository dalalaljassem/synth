import './MorseDivider.css';

/**
 * Animated rule made of the SYNTH morse code ("···—·—— —·—····").
 * The strip is rendered twice and translated by half its width, so the
 * loop is seamless. An optional section label sits on top of the line.
 */
export function MorseDivider({ code, label, labelId, tone = 'dark', direction = 'left', className = '' }) {
  const classes = [
    'morse-divider',
    `morse-divider--${tone}`,
    `morse-divider--${direction}`,
    label ? 'morse-divider--labelled' : '',
    className,
  ];

  return (
    <div className={classes.filter(Boolean).join(' ')}>
      {/* the moving morse line is switched off: sections are now separated by space alone */}
      {label && (
        <h2 className="morse-divider__label" id={labelId}>
          {label}
        </h2>
      )}
    </div>
  );
}
