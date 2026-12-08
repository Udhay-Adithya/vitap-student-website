import Image from "next/image"

type PhoneFrameProps = {
  src: string
  alt: string
  priority?: boolean
  sizes?: string
}

export function PhoneFrame({
  src,
  alt,
  priority = false,
  sizes = "(max-width: 640px) 70vw, 260px",
}: PhoneFrameProps) {
  return (
    <div className="mx-auto w-full max-w-[250px]">
      <div className="rounded-[2.25rem] border-[3px] border-black bg-black p-[6px] shadow-[6px_6px_0_#000] dark:border-yellow-300 dark:shadow-[6px_6px_0_#FFE500]">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-zinc-950">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-2 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full bg-black/80"
          />
          <Image
            src={src}
            alt={alt}
            width={1080}
            height={2400}
            sizes={sizes}
            priority={priority}
            className="h-auto w-full"
          />
        </div>
      </div>
    </div>
  )
}
