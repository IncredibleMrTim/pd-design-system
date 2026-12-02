import type { ReactNode } from "react"

/**
 * How the whole card is coloured. `success` is green, `warning` orange,
 * `danger` red and `neutral` grey. What each one means is up to the using app,
 * for example an age or a status.
 */
export type JobCardTone = "success" | "warning" | "danger" | "neutral"

/**
 * The old color names for a badge or a stage dot. They still work, as aliases
 * for slots 1 to 7 in this order: gray, yellow, red, orange, green, blue,
 * purple. Prefer the slot names (`badge1`, `dot1` and so on), which don't tie a
 * CSS variable to a color name.
 */
export type JobCardColor =
  | "gray"
  | "yellow"
  | "red"
  | "orange"
  | "green"
  | "blue"
  | "purple"

/**
 * A numbered badge color. A using app sets what each slot looks like with
 * `--job-card-badge-1-bg` to `--job-card-badge-10-bg`.
 */
export type JobCardBadgeSlot =
  | "badge1"
  | "badge2"
  | "badge3"
  | "badge4"
  | "badge5"
  | "badge6"
  | "badge7"
  | "badge8"
  | "badge9"
  | "badge10"

/**
 * A numbered stage dot color. A using app sets what each slot looks like with
 * `--job-card-summary-stage-dot-1` to `--job-card-summary-stage-dot-10`.
 */
export type JobCardDotSlot =
  | "dot1"
  | "dot2"
  | "dot3"
  | "dot4"
  | "dot5"
  | "dot6"
  | "dot7"
  | "dot8"
  | "dot9"
  | "dot10"

/**
 * How a pill looks.
 *
 * - `critical`: solid red, bold, with a shadow. For the most urgent flag.
 * - `warning`: solid yellow, bold, with a shadow. For a second priority flag.
 * - `danger`: solid red, not bold.
 * - `red`, `orange`, `green`, `blue`, `purple`: a soft tint.
 * - `outline`: a plain grey outline.
 * - `dashed`: a dashed outline, for something not final yet.
 */
export type JobCardPillTone =
  | "critical"
  | "warning"
  | "danger"
  | "red"
  | "orange"
  | "green"
  | "blue"
  | "purple"
  | "outline"
  | "dashed"

/** Where a job is in its life, shown top right of the card beside a coloured dot. */
export interface JobCardStage {
  /** The words shown, for example "In progress". */
  label: string
  /**
   * The dot colour. A slot (`dot1` to `dot10`) takes its color from a CSS
   * variable that a parent app sets. The old color names (`gray`, `yellow` and
   * so on) are aliases for slots 1 to 7. Any other CSS color is used as given.
   * Leave it out for the default dot, which a parent app changes with
   * `--job-card-summary-stage-dot`. Defaults to grey.
   */
  color?: JobCardDotSlot | JobCardColor | (string & {})
}

/** A block of colour to the left of the pills, for example a category. */
export interface JobCardBadge {
  /** The words shown. */
  label: string
  /**
   * The badge colour. A slot (`badge1` to `badge10`) takes its color from a CSS
   * variable that a parent app sets. The old color names (`gray`, `yellow` and
   * so on) are aliases for slots 1 to 7. Any other CSS color is used as given.
   */
  color: JobCardBadgeSlot | JobCardColor | (string & {})
}

/** A small rounded label, for example a flag or a requirement. */
export interface JobCardPill {
  /** The words shown. Also used as the React key, so keep them unique. */
  label: string
  /** How the pill looks. */
  tone: JobCardPillTone
  /** An icon before the label. Any 12 pixel svg, for example a lucide icon. */
  icon?: ReactNode
  /**
   * Priority pills lead, and are split from the others by a horizontal rule, so
   * they read as a separate group.
   */
  priority?: boolean
}

/** A pale blue notice bar across the bottom of the card. */
export interface JobCardBanner {
  /** The words shown. */
  label: string
  /** An icon before the label. Any 16 pixel svg, for example a lucide icon. */
  icon?: ReactNode
}

/** A full width button at the bottom of the card. */
export interface JobCardAction {
  /** The button text. */
  label: string
  /** Called when the button is clicked. It doesn't also trigger the card's `onClick`. */
  onClick: () => void
  /** Disables the button, for example while it is saving. */
  disabled?: boolean
}

/**
 * Everything a JobCard shows, already decided. The card works out nothing: the
 * using app turns its own job into this, so the card never needs to know the
 * app's types, rules, wording or date formats.
 */
export interface JobCardData {
  /** The card's heading, for example a PO number. */
  title: string
  /** A line under the heading, for example the customer. */
  subtitle?: string
  /** Where the job is. Leave out to hide it. */
  stage?: JobCardStage
  /** The card colour. Defaults to `neutral`. */
  tone?: JobCardTone
  /** Short grey lines under the subtitle, for example "Created by: Sam Jones". */
  details?: string[]
  /** A description of the work, shown in italics. */
  description?: string
  /** Bordered boxes of text under the description, one line each. */
  callouts?: string[]
  /** A colour block beside the pills. */
  badge?: JobCardBadge
  /** Status pills. */
  pills?: JobCardPill[]
  /** A bar across the bottom of the card. */
  banner?: JobCardBanner
}
