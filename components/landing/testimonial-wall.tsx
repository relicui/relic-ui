"use client"

/**
 * Testimonial wall: replies drift in columns that run in opposite
 * directions and fade out at the edges. Moving text is hard to read, so
 * pointing at the wall makes it coast to a stop (it eases out, it doesn't
 * halt), the reply under the pointer stays sharp while the rest dim, and
 * a gold caret blinks at the end of it.
 *
 * Reduced motion: nothing moves, the fade is removed and every reply is
 * shown once in a plain grid.
 */

import { useEffect, useRef } from "react"
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "motion/react"

import type { Testimonial } from "@/lib/testimonials"
import { cn } from "@/lib/utils"

/* Pixels per second for each column; the sign is the direction. */
const SPEEDS = [-26, 20, -32]
/* How quickly the wall coasts to a stop or picks back up (per second). */
const EASE = 5

export function XLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function VerifiedBadge() {
  return (
    <svg viewBox="0 0 24 24" aria-label="Verified" role="img" className="size-4 shrink-0">
      <path
        fill="#1d9bf0"
        d="M12 1.5l2.4 1.8 3-.2 1 2.8 2.6 1.6-.7 2.9 1.2 2.7-2.2 2 .1 3-2.9.8-1.5 2.6-2.9-.7L12 22.5l-2.1-1.7-2.9.7-1.5-2.6-2.9-.8.1-3-2.2-2 1.2-2.7-.7-2.9 2.6-1.6 1-2.8 3 .2z"
      />
      <path
        fill="none"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7.8 12.3l2.8 2.8 5.6-5.8"
      />
    </svg>
  )
}

function TestimonialCard({
  name,
  handle,
  quote,
  url,
  avatar,
  verified,
}: Testimonial) {
  const Shell = url ? "a" : "div"

  return (
    <figure
      className={cn(
        "group/card transition-[opacity,filter] duration-500",
        "group-hover/wall:opacity-35 group-hover/wall:blur-[1.5px]",
        "hover:opacity-100! hover:blur-none! hover:duration-200"
      )}
    >
      <Shell
        {...(url && { href: url, target: "_blank", rel: "noreferrer" })}
        className="block rounded-2xl border bg-card p-5 transition-colors duration-300 group-hover/card:border-foreground/20"
      >
        <figcaption className="flex items-center gap-3">
          {avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatar}
              alt=""
              loading="lazy"
              className="size-9 rounded-full border object-cover"
            />
          ) : (
            <span
              aria-hidden
              className="flex size-9 items-center justify-center rounded-full border bg-muted text-sm font-medium"
            >
              {name.charAt(0).toUpperCase()}
            </span>
          )}
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1 text-sm font-medium">
              <span className="truncate">{name}</span>
              {verified && <VerifiedBadge />}
            </p>
            {handle && (
              <p className="truncate text-sm text-muted-foreground">
                @{handle}
              </p>
            )}
          </div>
          <XLogo className="size-4 shrink-0 text-muted-foreground transition-colors group-hover/card:text-foreground" />
        </figcaption>
        <blockquote className="mt-4 text-sm leading-relaxed whitespace-pre-line">
          {quote}
          <span
            aria-hidden
            className="ml-0.5 inline-block h-[1.1em] w-0.5 translate-y-[0.2em] rounded-full bg-brand opacity-0 group-hover/card:animate-caret-blink"
          />
        </blockquote>
      </Shell>
    </figure>
  )
}

function Column({
  items,
  speed,
  running,
  index,
}: {
  items: Testimonial[]
  speed: number
  running: React.RefObject<boolean>
  index: number
}) {
  const reduce = useReducedMotion()
  const track = useRef<HTMLDivElement>(null)
  const half = useRef(0)
  const factor = useRef(1)
  const y = useMotionValue(0)

  // One copy's height, so the loop can wrap seamlessly.
  useEffect(() => {
    const el = track.current
    if (!el) return
    const measure = () => {
      half.current = el.scrollHeight / 2
      if (speed > 0 && y.get() === 0) y.set(-half.current)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [speed, y])

  useAnimationFrame((_, delta) => {
    if (reduce || !half.current) return
    const dt = Math.min(delta, 64) / 1000
    const target = running.current ? 1 : 0
    factor.current += (target - factor.current) * (1 - Math.exp(-dt * EASE))
    if (factor.current < 0.001 && target === 0) return

    let next = y.get() + speed * factor.current * dt
    if (next <= -half.current) next += half.current
    if (next > 0) next -= half.current
    y.set(next)
  })

  return (
    <motion.div
      className="min-w-0 flex-1"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ type: "spring", stiffness: 140, damping: 22, delay: index * 0.12 }}
    >
      <motion.div ref={track} style={{ y }} className="motion-reduce:transform-none!">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1 || undefined}
            className={cn(
              "flex flex-col gap-4 pb-4",
              copy === 1 && "motion-reduce:hidden"
            )}
          >
            {items.map((t, i) => (
              <TestimonialCard key={`${t.name}-${i}`} {...t} />
            ))}
          </div>
        ))}
      </motion.div>
    </motion.div>
  )
}

function Wall({
  testimonials,
  columns,
  className,
}: {
  testimonials: Testimonial[]
  columns: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref)
  const hovered = useRef(false)
  const running = useRef(true)

  useEffect(() => {
    running.current = inView && !hovered.current
  }, [inView])

  // Round-robin keeps the list order reading across the top row.
  const cols = Array.from({ length: columns }, (_, c) =>
    testimonials.filter((_, i) => i % columns === c)
  )

  return (
    <div
      ref={ref}
      onPointerEnter={() => {
        hovered.current = true
        running.current = false
      }}
      onPointerLeave={() => {
        hovered.current = false
        running.current = inView
      }}
      className={cn(
        "group/wall relative h-[40rem] overflow-hidden md:h-[44rem]",
        "[mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)]",
        "motion-reduce:h-auto motion-reduce:[mask-image:none]",
        className
      )}
    >
      <div className="flex gap-4">
        {cols.map((items, c) => (
          <Column
            key={c}
            index={c}
            items={items}
            speed={SPEEDS[c % SPEEDS.length]}
            running={running}
          />
        ))}
      </div>
    </div>
  )
}

export function TestimonialWall({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <div className="mt-12">
      {/* One wall per breakpoint; hidden ones are out of view, so they idle. */}
      <Wall testimonials={testimonials} columns={1} className="sm:hidden" />
      <Wall
        testimonials={testimonials}
        columns={2}
        className="hidden sm:block lg:hidden"
      />
      <Wall testimonials={testimonials} columns={3} className="hidden lg:block" />
    </div>
  )
}
