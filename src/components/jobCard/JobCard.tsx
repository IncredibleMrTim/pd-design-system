"use client"

import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { JobCardBannerBar } from "./JobCardBannerBar"
import { JobCardBadgeBlock, JobCardSummary } from "./JobCardParts"
import { JobCardPillList } from "./JobCardPills"
import type { JobCardAction, JobCardData, JobCardTone } from "./JobCardTypes"

// Fixed palette colours on purpose: the shadcn theme tokens have no success or
// warning colours to map them to.
const CARD_TONE_CLASSES: Record<JobCardTone, string> = {
  success:
    "border-(--job-card-success-border,var(--color-green-400)) bg-(--job-card-success-bg,var(--color-green-50))",
  warning:
    "border-(--job-card-warning-border,var(--color-orange-400)) bg-(--job-card-warning-bg,var(--color-orange-50))",
  danger:
    "border-(--job-card-danger-border,var(--color-red-400)) bg-(--job-card-danger-bg,var(--color-red-50))",
  neutral:
    "border-(--job-card-neutral-border,var(--color-gray-300)) bg-(--job-card-neutral-bg,var(--color-gray-50))",
}

export interface JobCardProps {
  /**
   * What to show, already decided. The card works out nothing, so turn the
   * app's own job into this before passing it in.
   */
  job: JobCardData
  /**
   * Called when the card is clicked. Without it the card isn't clickable and
   * doesn't show a pointer.
   */
  onClick?: () => void
  /**
   * A full width button at the bottom of the card. Clicking it doesn't also
   * call `onClick`.
   */
  action?: JobCardAction
  /** Content before the title, for example a checkbox. */
  leadingContent?: ReactNode
  /** Extra content at the very bottom of the card. */
  expandedContent?: ReactNode
  /** Extra classes for the card, for example to change its margin. */
  className?: string
}

/**
 * A card for one job: a title, an optional stage, subtitle, detail lines,
 * description, badge, pills and a banner, coloured by a tone.
 *
 * It only displays what it is given, so it has no idea what a job is in any
 * particular app. The using app decides every word and colour, which is what
 * lets one card serve different projects.
 *
 * - Leave a field out and its part of the card disappears.
 * - Pills marked `priority` lead, split from the others by a rule.
 * - The card's colors come from `job.tone`, and can be changed with CSS
 *   variables (see below).
 *
 * ## Changing colors with CSS variables
 *
 * Every color on the card is read from a CSS variable, such as
 * `--job-card-banner-bg`, with a default color as the fallback. To recolor the
 * cards, set the variable on any element around them. No props are needed:
 *
 *     .my-app {
 *       --job-card-success-bg: #dcfce7;
 *       --job-card-banner-bg: #fef3c7;
 *     }
 *
 * Variables inherit, so one set on `:root` changes every card, and one set on a
 * wrapper changes only the cards inside it. Set just the ones you want to
 * change. Any you leave out keep their default. Use any CSS color, and spell the
 * name exactly, because a misspelled variable is ignored without a warning.
 *
 * The CSS variables panel below lists every variable with what it sets and its
 * default. The Theme Variables story lets you try them, and Parent Overrides
 * shows the same thing as a test.
 */
export const JobCard = ({
  job,
  onClick,
  action,
  leadingContent,
  expandedContent,
  className,
}: JobCardProps) => {
  const hasPills = Boolean(job.pills && job.pills.length > 0)

  return (
    <Card
      onClick={onClick}
      className={cn(
        // The shadcn Card adds vertical padding, a gap, bigger corners and a
        // ring. The card's own padding is set on CardContent below, so those
        // are cancelled here to keep the original, tighter layout.
        "gap-0 py-0 rounded-lg ring-0 shadow-xs",
        "border-2 mb-2.5 active:scale-[0.98] transition-all hover:opacity-90",
        onClick && "cursor-pointer",
        CARD_TONE_CLASSES[job.tone ?? "neutral"],
        className,
      )}
    >
      <CardContent className="p-3.5">
        <div className="flex justify-between items-start mb-2">
          <JobCardSummary job={job} leadingContent={leadingContent} />
        </div>

        {(job.badge || hasPills) && (
          <div className="flex gap-2 text-xs">
            {job.badge && (
              <JobCardBadgeBlock badge={job.badge} hasPills={hasPills} />
            )}
            {hasPills && <JobCardPillList pills={job.pills ?? []} />}
          </div>
        )}

        {job.banner && <JobCardBannerBar banner={job.banner} />}

        {action && (
          <Button
            onClick={(event) => {
              event.stopPropagation()
              action.onClick()
            }}
            className={cn(
              "w-full mt-3 border rounded-lg py-2.5 text-sm font-normal",
              "bg-(--job-card-action-bg,var(--color-white))",
              "border-(--job-card-action-border,var(--color-gray-300))",
              "text-(--job-card-action-text,var(--color-gray-700))",
              "hover:bg-(--job-card-action-hover-bg,var(--color-gray-50))",
            )}
            variant="outline"
            disabled={action.disabled}
          >
            {action.label}
          </Button>
        )}
        <div>{expandedContent}</div>
      </CardContent>
    </Card>
  )
}
