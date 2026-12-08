/* eslint-disable @next/next/no-img-element -- remote badge artwork, served as is */
import { APP_STORE, PLAY_STORE } from "@/lib/site";

// Official badge artwork, loaded from the stores' own badge services.
const APP_STORE_BADGE =
  "https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg";
const PLAY_BADGE =
  "https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png";

// Brand glyphs for the compact buttons, from the Simple Icons CDN.
const icon = (slug: string, color: string) =>
  `https://cdn.simpleicons.org/${slug}/${color}`;

type StoreBadgesProps = {
  className?: string;
  compact?: boolean;
};

const compactButton =
  "flex h-9 w-9 items-center justify-center rounded-full border-2 border-black bg-white transition-transform duration-150 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-black dark:border-zinc-600 dark:bg-zinc-800 dark:focus-visible:outline-yellow-300";

function Glyph({ slug }: { slug: string }) {
  return (
    <>
      <img
        src={icon(slug, "000000")}
        alt=""
        width={16}
        height={16}
        className="h-4 w-4 dark:hidden"
      />
      <img
        src={icon(slug, "ffffff")}
        alt=""
        width={16}
        height={16}
        className="hidden h-4 w-4 dark:block"
      />
    </>
  );
}

export function StoreBadges({
  className = "",
  compact = false,
}: StoreBadgesProps) {
  if (compact) {
    return (
      <div className={`flex items-center gap-1 ${className}`}>
        <a
          href={PLAY_STORE}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Get VITAP Student on Google Play"
          title="Google Play"
          className={compactButton}
        >
          <Glyph slug="googleplay" />
        </a>
        <a
          href={APP_STORE}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download VITAP Student on the App Store"
          title="App Store"
          className={compactButton}
        >
          <Glyph slug="apple" />
        </a>
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a
        href={APP_STORE}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download VITAP Student on the App Store"
        className="block rounded-[0.7rem] transition-transform duration-150 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-black dark:focus-visible:outline-yellow-300"
      >
        <img
          src={APP_STORE_BADGE}
          alt="Download on the App Store"
          width={150}
          height={50}
          className="h-[50px] w-auto"
        />
      </a>
      <a
        href={PLAY_STORE}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get VITAP Student on Google Play"
        className="block rounded-[0.7rem] transition-transform duration-150 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-black dark:focus-visible:outline-yellow-300"
      >
        {/* The artwork carries its own transparent margin; the negative
            margin trims it so the badge lines up with the App Store one. */}
        <img
          src={PLAY_BADGE}
          alt="Get it on Google Play"
          width={194}
          height={75}
          className="-mx-[12px] -my-[12px] h-[74px] w-auto"
        />
      </a>
    </div>
  );
}
