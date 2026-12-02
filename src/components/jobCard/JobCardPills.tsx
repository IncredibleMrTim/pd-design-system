import type { JobCardPill, JobCardPillTone } from "./JobCardTypes"

// The status colours are fixed palette colours on purpose: the shadcn theme
// tokens have no success, warning or tint colours to map them to.
const PILL_BASE =
  "flex items-center gap-1 h-5 rounded-full text-center text-[10px] md:text-xs [&>svg]:w-3 [&>svg]:h-3"

const PILL_TONE_CLASSES: Record<JobCardPillTone, string> = {
  critical:
    "px-3 font-bold shadow-md shadow-red-900/70 bg-(--job-card-pill-critical-bg,var(--color-red-500)) text-(--job-card-pill-critical-text,var(--color-white))",
  warning:
    "px-3 font-bold shadow-md shadow-yellow-800/70 bg-(--job-card-pill-warning-bg,var(--color-yellow-300)) text-(--job-card-pill-warning-text,var(--color-gray-900))",
  danger:
    "px-4 border shadow bg-(--job-card-pill-danger-bg,var(--color-red-400)) text-(--job-card-pill-danger-text,var(--color-white))",
  red: "px-4 border shadow bg-(--job-card-pill-red-bg,var(--color-red-200))",
  orange:
    "px-4 border shadow bg-(--job-card-pill-orange-bg,var(--color-orange-200))",
  green:
    "px-4 border shadow bg-(--job-card-pill-green-bg,var(--color-green-200))",
  blue: "px-4 border shadow bg-(--job-card-pill-blue-bg,var(--color-blue-200))",
  purple:
    "px-4 border shadow bg-(--job-card-pill-purple-bg,var(--color-purple-200))",
  outline:
    "px-3 border bg-(--job-card-pill-outline-bg,var(--color-white)) border-(--job-card-pill-outline-border,var(--color-gray-300)) text-(--job-card-pill-outline-text,var(--color-gray-600))",
  dashed:
    "px-3 border border-dashed bg-(--job-card-pill-dashed-bg,var(--color-white)) border-(--job-card-pill-dashed-border,var(--color-gray-400)) text-(--job-card-pill-dashed-text,var(--color-gray-600))",
}

/** One pill: a small rounded label, with an optional icon before the words. */
export const JobCardPillItem = ({ pill }: { pill: JobCardPill }) => (
  <span className={`${PILL_BASE} ${PILL_TONE_CLASSES[pill.tone]}`}>
    {pill.icon}
    {pill.label}
  </span>
)

/**
 * The pills, with the priority ones first. When both groups are present a
 * horizontal rule splits them, so the priority pills read as a separate group.
 */
export const JobCardPillList = ({ pills }: { pills: JobCardPill[] }) => {
  const priorityPills = pills.filter((pill) => pill.priority)
  const otherPills = pills.filter((pill) => !pill.priority)

  return (
    <div className="flex gap-2 flex-wrap">
      {priorityPills.length > 0 && (
        <div
          className={`flex gap-2 w-full ${otherPills.length > 0 ? "pb-2 border-b" : ""}`}
        >
          {priorityPills.map((pill) => (
            <JobCardPillItem key={pill.label} pill={pill} />
          ))}
        </div>
      )}
      {otherPills.map((pill) => (
        <JobCardPillItem key={pill.label} pill={pill} />
      ))}
    </div>
  )
}
