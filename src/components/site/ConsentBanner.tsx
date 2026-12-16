import { Link } from "../../lib/router";
import { Button } from "../ui/button";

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
      <Button size="sm" className="h-[44px] text-base leading-6" onClick={onAllow}>
        Allow analytics
      </Button>
      <Button
        variant="outline"
        size="sm"
        className="h-[44px] border-[1.5px] border-ink/20 px-5 font-semibold leading-6 shadow-none hover:border-ink/40 hover:bg-transparent"
        onClick={onDecline}
      >
        No thanks
      </Button>
    </div>
  </aside>
);
