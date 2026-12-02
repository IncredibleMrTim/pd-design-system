import type { ReactNode } from "react"
import type {
  JobCardBadge,
  JobCardBadgeSlot,
  JobCardColor,
  JobCardData,
  JobCardDotSlot,
} from "./JobCardTypes"
import { cn } from "cn"

const DEFAULT_STAGE_COLOR = "var(--job-card-summary-stage-dot, #6b7280)"

// Slots 1 to 7 keep the old named colors, 8 to 10 start grey. Every class is
// written out in full because Tailwind only finds whole class names.
const BADGE_SLOT_CLASSES: Record<JobCardBadgeSlot, string> = {
  badge1: "bg-(--job-card-badge-1-bg,var(--color-gray-300))",
  badge2: "bg-(--job-card-badge-2-bg,var(--color-yellow-300))",
  badge3: "bg-(--job-card-badge-3-bg,var(--color-red-300))",
  badge4: "bg-(--job-card-badge-4-bg,var(--color-orange-300))",
  badge5: "bg-(--job-card-badge-5-bg,var(--color-green-300))",
  badge6: "bg-(--job-card-badge-6-bg,var(--color-blue-300))",
  badge7: "bg-(--job-card-badge-7-bg,var(--color-purple-300))",
  badge8: "bg-(--job-card-badge-8-bg,var(--color-gray-300))",
  badge9: "bg-(--job-card-badge-9-bg,var(--color-gray-300))",
  badge10: "bg-(--job-card-badge-10-bg,var(--color-gray-300))",
}

// Shade 500, not the badge's 300, because the dot is tiny and has to stand out.
const STAGE_DOT_CLASSES: Record<JobCardDotSlot, string> = {
  dot1: "bg-(--job-card-summary-stage-dot-1,var(--color-gray-500))",
  dot2: "bg-(--job-card-summary-stage-dot-2,var(--color-yellow-500))",
  dot3: "bg-(--job-card-summary-stage-dot-3,var(--color-red-500))",
  dot4: "bg-(--job-card-summary-stage-dot-4,var(--color-orange-500))",
  dot5: "bg-(--job-card-summary-stage-dot-5,var(--color-green-500))",
  dot6: "bg-(--job-card-summary-stage-dot-6,var(--color-blue-500))",
  dot7: "bg-(--job-card-summary-stage-dot-7,var(--color-purple-500))",
  dot8: "bg-(--job-card-summary-stage-dot-8,var(--color-gray-500))",
  dot9: "bg-(--job-card-summary-stage-dot-9,var(--color-gray-500))",
  dot10: "bg-(--job-card-summary-stage-dot-10,var(--color-gray-500))",
}

// The old color names, kept as aliases so apps that use them look the same.
const LEGACY_COLOR_SLOTS: Record<JobCardColor, number> = {
  gray: 1,
  yellow: 2,
  red: 3,
  orange: 4,
  green: 5,
  blue: 6,
  purple: 7,
}

/** The slot a color value means: a slot name, or an old color name. Anything else is a CSS color. */
const getSlotNumber = (
  color: string,
  slotPrefix: "badge" | "dot",
): number | undefined => {
  if (Object.hasOwn(LEGACY_COLOR_SLOTS, color)) {
    return LEGACY_COLOR_SLOTS[color as JobCardColor]
  }
  const match = new RegExp(`^${slotPrefix}(10|[1-9])$`).exec(color)
  return match ? Number(match[1]) : undefined
}

const getBadgeSlotClass = (color: string) => {
  const slot = getSlotNumber(color, "badge")
  return slot === undefined
    ? undefined
    : BADGE_SLOT_CLASSES[`badge${slot}` as JobCardBadgeSlot]
}

const getStageDotClass = (color: string) => {
  const slot = getSlotNumber(color, "dot")
  return slot === undefined
    ? undefined
    : STAGE_DOT_CLASSES[`dot${slot}` as JobCardDotSlot]
}

interface JobCardHeadingProps {
  title: string
  stage: JobCardData["stage"]
  leadingContent?: ReactNode
}

/** The title on the left, and the stage with its coloured dot on the right. */
export const JobCardHeading = ({
  title,
  stage,
  leadingContent,
}: JobCardHeadingProps) => {
  const dotColor = stage?.color
  const dotClass = dotColor === undefined ? undefined : getStageDotClass(dotColor)

  return (
    <div className="flex items-center gap-2 mb-1">
      <div className="flex justify-between w-full">
        <span className="flex items-center gap-2 font-bold text-base">
          {leadingContent}
          {title}
        </span>
        {stage && (
          <div className="flex items-center gap-2 text-xs">
            <span
              className={cn("w-2 h-2 rounded-full", dotClass)}
              style={
                dotClass
                  ? undefined
                  : { backgroundColor: dotColor ?? DEFAULT_STAGE_COLOR }
              }
            ></span>
            <span className="text-(--job-card-summary-stage,var(--color-gray-900))">
              {stage.label}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

/** Short grey lines, one per entry. */
export const JobCardDetails = ({ details }: { details: string[] }) => (
  <div className="flex flex-col gap-1">
    {details.map((detail, index) => (
      <div
        key={`${index}-${detail}`}
        className="text-xs text-(--job-card-summary-details,var(--color-gray-400))"
      >
        {detail}
      </div>
    ))}
  </div>
)

/** Bordered boxes of text, one per entry. */
export const JobCardCallouts = ({ callouts }: { callouts: string[] }) => (
  <div className="flex justify-between w-full">
    <div className="text-xs my-1 w-full space-y-1">
      {callouts.map((callout, index) => (
        <div
          key={`${index}-${callout}`}
          className="flex gap-2 items-center border p-2 rounded shadow border-(--job-card-summary-callout-border,var(--border)) bg-(--job-card-summary-callout-bg,var(--color-white))"
        >
          <span>{callout}</span>
        </div>
      ))}
    </div>
  </div>
)

/** The top of the card: heading, subtitle, detail lines, description and callouts. */
export const JobCardSummary = ({
  job,
  leadingContent,
}: {
  job: JobCardData
  leadingContent?: ReactNode
}) => (
  <div className="w-full">
    <JobCardHeading
      title={job.title}
      stage={job.stage}
      leadingContent={leadingContent}
    />
    {job.subtitle && (
      <div className="text-[13px] text-(--job-card-summary-subtitle,var(--color-gray-600)) mb-1">
        {job.subtitle}
      </div>
    )}
    {job.details && job.details.length > 0 && (
      <JobCardDetails details={job.details} />
    )}
    {job.description && (
      <div className="text-sm italic mt-1 text-(--job-card-summary-description,var(--color-gray-700))">
        {job.description}
      </div>
    )}
    {job.callouts && job.callouts.length > 0 && (
      <JobCardCallouts callouts={job.callouts} />
    )}
  </div>
)

/** A block of colour to the left of the pills. It gets a divider when pills follow. */
export const JobCardBadgeBlock = ({
  badge,
  hasPills,
}: {
  badge: JobCardBadge
  hasPills: boolean
}) => {
  const badgeClass = getBadgeSlotClass(badge.color)

  return (
    <div className={`flex pr-4 w-20 ${hasPills ? "border-r" : ""}`}>
      <span
        className={cn(
          "flex items-center shadow border rounded px-4 py-1 text-center text-wrap",
          badgeClass,
          hasPills && "border-r",
        )}
        style={badgeClass ? undefined : { backgroundColor: badge.color }}
      >
        {badge.label}
      </span>
    </div>
  )
}
