import { APP_STORE, PLAY_STORE } from "@/lib/site"

function GooglePlayMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path d="M4 3.2v17.6L14.2 12 4 3.2Z" fill="currentColor" />
      <path d="m14.2 12 3.1 3.1 2.4-1.4c1-.6 1-1.8 0-2.4l-2.4-1.4-3.1 3.1Z" fill="currentColor" opacity=".55" />
      <path d="m14.2 12 3.1-3.1 2.4 1.4c1 .6 1 1.8 0 2.4l-2.4 1.4L14.2 12Z" fill="currentColor" opacity=".8" />
    </svg>
  )
}

function AppleMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M16.6 12.7c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.8-3.5.8-.7 0-1.8-.8-3-.8-1.5 0-2.9.9-3.7 2.2-1.6 2.7-.4 6.7 1.1 8.9.7 1.1 1.6 2.3 2.8 2.2 1.1 0 1.5-.7 2.9-.7s1.7.7 2.9.7c1.2 0 2-1.1 2.7-2.2.9-1.3 1.2-2.6 1.2-2.6-.1 0-2.2-.9-2.2-3.2ZM14.3 5.8c.6-.8 1.1-1.8 1-2.8-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-1 2.8 1 .1 2-.6 2.7-1.4Z" />
    </svg>
  )
}

type StoreBadgesProps = {
  className?: string
  compact?: boolean
}

export function StoreBadges({ className = "", compact = false }: StoreBadgesProps) {
  if (compact) {
    return (
      <div className={`flex items-center gap-1 ${className}`}>
        <a
          href={PLAY_STORE}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Get VITAP Student on Google Play"
          title="Google Play"
          className="flex h-9 w-9 items-center justify-center border-2 border-black bg-white text-black transition-transform duration-150 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-black dark:border-yellow-300 dark:bg-zinc-800 dark:text-yellow-300 dark:focus-visible:outline-yellow-300"
        >
          <GooglePlayMark className="h-4 w-4" />
        </a>
        <a
          href={APP_STORE}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download VITAP Student on the App Store"
          title="App Store"
          className="flex h-9 w-9 items-center justify-center border-2 border-black bg-white text-black transition-transform duration-150 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-black dark:border-yellow-300 dark:bg-zinc-800 dark:text-yellow-300 dark:focus-visible:outline-yellow-300"
        >
          <AppleMark className="h-4 w-4" />
        </a>
      </div>
    )
  }

  return (
    <div className={`flex flex-wrap items-stretch gap-3 ${className}`}>
      <a
        href={PLAY_STORE}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex min-h-14 items-center gap-3 border-2 border-black bg-white px-4 py-2.5 text-black shadow-[4px_4px_0_#000] transition-transform duration-150 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-black dark:border-yellow-300 dark:bg-zinc-900 dark:text-white dark:shadow-[4px_4px_0_#27272a] dark:focus-visible:outline-yellow-300"
      >
        <GooglePlayMark className="h-6 w-6 shrink-0" />
        <span className="flex flex-col text-left leading-none">
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
            Get it on
          </span>
          <span className="mt-1 text-base font-black tracking-tight">Google Play</span>
        </span>
      </a>
      <a
        href={APP_STORE}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex min-h-14 items-center gap-3 border-2 border-black bg-white px-4 py-2.5 text-black shadow-[4px_4px_0_#000] transition-transform duration-150 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-black dark:border-yellow-300 dark:bg-zinc-900 dark:text-white dark:shadow-[4px_4px_0_#27272a] dark:focus-visible:outline-yellow-300"
      >
        <AppleMark className="h-6 w-6 shrink-0" />
        <span className="flex flex-col text-left leading-none">
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-400">
            Download on the
          </span>
          <span className="mt-1 text-base font-black tracking-tight">App Store</span>
        </span>
      </a>
    </div>
  )
}
