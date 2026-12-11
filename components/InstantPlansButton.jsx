'use client';

/**
 * Anchor link that jumps straight to the target section without smooth-scroll animation.
 */
export default function InstantPlansButton({
  targetId = 'fresh-plans',
  className = 'fresh-button dark',
  children = 'See plans ↓',
}) {
  const handleClick = (e) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (!target) return;
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    target.scrollIntoView({ behavior: 'instant', block: 'start' });
    html.style.scrollBehavior = prevBehavior;
  };

  return (
    <a className={className} href={`#${targetId}`} onClick={handleClick}>
      {children}
    </a>
  );
}
