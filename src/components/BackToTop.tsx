import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

/**
 * Article-page "back to top" button.
 *
 * It only surfaces while the user's gesture shows intent to head back up the
 * page (wheel/touch swipe toward the top, i.e. scroll position decreasing),
 * and hides again when they scroll down, reach the top, or pause for a moment.
 */
export const BackToTop = () => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let hideTimer = 0;
    let rafId = 0;

    const hide = () => {
      window.clearTimeout(hideTimer);
      setVisible(false);
    };

    const showBriefly = () => {
      if (window.scrollY < 240) {
        hide();
        return;
      }
      setVisible(true);
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => setVisible(false), 2200);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const y = window.scrollY;
        const dy = y - lastY;
        lastY = y;
        if (y < 240) {
          hide();
        } else if (dy < -4) {
          showBriefly();
        } else if (dy > 4) {
          hide();
        }
      });
    };

    const onWheel = (e: WheelEvent) => {
      if (e.deltaY < 0) showBriefly();
      else if (e.deltaY > 0) hide();
    };

    // Touch: dragging the finger downward reveals earlier content (scrolling up).
    let touchY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      const y = e.touches[0]?.clientY ?? touchY;
      const fingerDy = y - touchY;
      touchY = y;
      if (fingerDy > 6) showBriefly();
      else if (fingerDy < -6) hide();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.clearTimeout(hideTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <button
      type="button"
      className={`back-to-top${visible ? ' is-visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={t('article.backToTop')}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <line x1="12" y1="19" x2="12" y2="6" />
        <polyline points="5.5 12.5 12 6 18.5 12.5" />
      </svg>
    </button>
  );
};