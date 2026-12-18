import { useEffect, useState, type ReactNode } from 'react';
import { countVisit } from '../lib/visitCounter';

export const EyeIcon = ({ size = 14 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

interface VisitCounterProps {
  /** Counter key inside the site namespace, e.g. "site-visits" or "article-bridge". */
  counterKey: string;
  /** Renders the badge once the count has loaded; receives the number. */
  children: (count: number) => ReactNode;
}

/** Counts one visit for `counterKey` per page load and renders `children(count)`.
 *  Renders nothing while loading or when the counter service is unavailable. */
export const VisitCounter = ({ counterKey, children }: VisitCounterProps) => {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let alive = true;
    void countVisit(counterKey).then((value) => {
      if (alive && value !== null) setCount(value);
    });
    return () => {
      alive = false;
    };
  }, [counterKey]);

  if (count === null) return null;
  return <>{children(count)}</>;
};