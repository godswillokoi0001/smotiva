import { Link } from "../../lib/router";

type ConsentBannerProps = {
  onAllow: () => void;
  onDecline: () => void;
};

/**
 * Asks for analytics consent before any recording starts. Styled to sit over
 * the cream/ink site palette without covering navigation.
 */
export const ConsentBanner = ({ onAllow, onDecline }: ConsentBannerProps): JSX.Element => (
  <aside
    aria-label="Analytics consent"
    className="fixed inset-x-4 bottom-4 z-[60] mx-auto flex max-w-[560px] flex-col gap-4 rounded-2xl border border-ink/10 bg-cream p-5 shadow-[0_16px_40px_rgba(6,16,38,0.18)] md:inset-x-auto md:left-8 md:bottom-8 md:p-6"
  >
    <p className="font-general text-sm leading-6 text-[#292828]">
      We&apos;d like to record anonymised session replays and page views to see
      how the site is used. Every form field is masked, and nothing is recorded
      unless you allow it. Read our{" "}
      <Link className="font-medium text-brand underline underline-offset-2" href="/privacy">
        privacy notice
      </Link>
      .
    </p>
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={onAllow}
        className="inline-flex h-[44px] items-center justify-center rounded-xl bg-brand px-5 font-lufga text-base font-semibold leading-6 text-white shadow-effect-shadow-small transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
      >
        Allow analytics
      </button>
      <button
        type="button"
        onClick={onDecline}
        className="inline-flex h-[44px] items-center justify-center rounded-xl border-[1.5px] border-ink/20 px-5 font-lufga text-base font-semibold leading-6 text-ink transition-colors hover:border-ink/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
      >
        No thanks
      </button>
    </div>
  </aside>
);
