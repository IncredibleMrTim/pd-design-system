import type { ReactNode } from "react"
import type { JobCardBadge, JobCardColor, JobCardData } from "./JobCardTypes"

const DEFAULT_STAGE_COLOR = "#6b7280"

// Fixed palette colours on purpose: the shadcn theme tokens have no tints.
const BADGE_COLOR_CLASSES: Record<JobCardColor, string> = {
  gray: "bg-(--job-card-badge-gray-bg,var(--color-gray-300))",
  yellow: "bg-(--job-card-badge-yellow-bg,var(--color-yellow-300))",
  red: "bg-(--job-card-badge-red-bg,var(--color-red-300))",
  orange: "bg-(--job-card-badge-orange-bg,var(--color-orange-300))",
  green: "bg-(--job-card-badge-green-bg,var(--color-green-300))",
  blue: "bg-(--job-card-badge-blue-bg,var(--color-blue-300))",
  purple: "bg-(--job-card-badge-purple-bg,var(--color-purple-300))",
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
}: JobCardHeadingProps) => (
  <div className="flex items-center gap-2 mb-1">
    <div className="flex justify-between w-full">
      <span className="flex items-center gap-2 font-bold text-base">
        {leadingContent}
        {title}
      </span>
      {stage && (
        <div className="flex items-center gap-2 text-xs">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: stage.color ?? DEFAULT_STAGE_COLOR }}
          ></span>
          <span className="text-(--job-card-summary-stage,var(--color-gray-900))">
            {stage.label}
          </span>
        </div>
      )}
    </div>
  </div>
)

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
}) => (
  <div className={`flex pr-4 w-20 ${hasPills ? "border-r" : ""}`}>
    <span
      className={`flex items-center shadow border rounded px-4 py-1 text-center text-wrap ${BADGE_COLOR_CLASSES[badge.color]} ${hasPills ? "border-r" : ""}`}
    >
      {badge.label}
    </span>
  </div>
)
