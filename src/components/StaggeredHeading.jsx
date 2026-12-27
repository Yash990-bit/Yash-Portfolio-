import React from 'react';

/**
 * Renders a section heading with staggered up-and-down tilted letters matching Ecosystem Contributions.
 * Uses pure CSS transforms for zero animation overhead while scrolling.
 */
const StaggeredHeading = ({ primary, accent, className = 'text-4xl md:text-6xl font-bold text-white' }) => {
  const renderWord = (text, colorClass = '', offset = 0) =>
    text.split('').map((ch, i) => {
      const idx = i + offset;
      const y = (idx % 2 === 0 ? -1 : 1) * (3 + (idx % 3) * 2);
      const rotate = (idx % 2 === 0 ? -1 : 1) * (2 + (idx % 3) * 1.5);
      return (
        <span
          key={`${offset}-${i}`}
          style={{ transform: `translateY(${y}px) rotate(${rotate}deg)` }}
          className={`inline-block transition-transform duration-200 hover:!transform-none ${colorClass}`}
        >
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      );
    });

  return (
    <h2 className={`${className} flex flex-wrap justify-center items-baseline`}>
      <span className="inline-flex flex-wrap justify-center">{renderWord(primary, '', 0)}</span>
      {accent && (
        <span className="inline-flex flex-wrap justify-center">
          {renderWord(accent, 'text-[#e5dcc5]', primary.length)}
        </span>
      )}
    </h2>
  );
};

export default StaggeredHeading;
