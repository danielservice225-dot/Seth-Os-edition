import React, { useEffect, useRef, useState } from 'react';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'button' | 'a';
  href?: string;
  onClick?: () => void;
  delayIndex?: number;
  id?: string;
  ariaLabel?: string;
}

export function SpotlightCard({
  children,
  className = '',
  as = 'div',
  href,
  onClick,
  delayIndex = 0,
  id,
  ariaLabel,
}: SpotlightCardProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '80px 0px', threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const combinedClass = `spotlight-card reveal-item ${
    revealed ? 'reveal-animate' : ''
  } ${className}`;

  const style: React.CSSProperties = revealed
    ? { animationDelay: `${(delayIndex % 6) * 80}ms` }
    : {};

  if (as === 'a') {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        id={id}
        href={href}
        onClick={(e) => {
          if (onClick) {
            e.preventDefault();
            onClick();
          }
        }}
        onMouseMove={handleMouseMove}
        className={combinedClass}
        style={style}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  if (as === 'button') {
    return (
      <button
        ref={ref as React.RefObject<HTMLButtonElement>}
        id={id}
        type="button"
        onClick={onClick}
        onMouseMove={handleMouseMove}
        className={combinedClass}
        style={style}
        aria-label={ariaLabel}
      >
        {children}
      </button>
    );
  }

  if (as === 'article') {
    return (
      <article
        ref={ref as React.RefObject<HTMLElement>}
        id={id}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        className={combinedClass}
        style={style}
        aria-label={ariaLabel}
      >
        {children}
      </article>
    );
  }

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      id={id}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      className={combinedClass}
      style={style}
      aria-label={ariaLabel}
    >
      {children}
    </div>
  );
}
