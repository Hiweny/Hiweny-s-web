import { useTranslation } from 'react-i18next';
import { EyeIcon, VisitCounter } from '../VisitCounter';

export const Footer = () => {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 border-t border-border/40 bg-surface/20 px-6 py-10 text-center text-xs text-muted backdrop-blur">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-3">
        <VisitCounter counterKey="site-visits">
          {(count) => (
            <span
              className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface/50 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted backdrop-blur"
              title={t('footer.visits')}
            >
              <EyeIcon />
              <span>{t('footer.visits')}</span>
              <span className="tabular-nums tracking-normal text-accent">{count.toLocaleString()}</span>
            </span>
          )}
        </VisitCounter>
        <p className="text-xs text-muted/80">
          © {year} Hiweny — {t('footer.text')}
        </p>
      </div>
    </footer>
  );
};
