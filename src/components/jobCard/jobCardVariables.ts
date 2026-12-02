import type {
  JobCardColor,
  JobCardPillTone,
  JobCardTone,
} from "./JobCardTypes"

/**
 * What each group of variables covers, shown under its heading on the docs
 * page. The keys are the only valid groups, so a new group needs a description.
 */
export const JOB_CARD_GROUP_DESCRIPTIONS = {
  "Card tones":
    "The whole card's background and border. A card's tone comes from the job, so there is a pair for each of success, warning, danger and neutral.",
  Text: "The words on the card: the subtitle, detail lines, stage label and description. The job title takes the text color of whatever the card sits in.",
  Callouts:
    "The bordered boxes of text under the description, one box per callout.",
  Badges:
    "The block of color beside the pills. Only the background changes, with one variable for each badge color.",
  Pills:
    "The small rounded labels. Every tone has a background. Critical, warning and danger also set the text color, and outline and dashed set the text and the border.",
  Banner: "The notice bar across the bottom of the card.",
  "Action button":
    "The full width button at the bottom of the card, including its background while hovering.",
} as const

/** A heading the variables are grouped under. */
export type JobCardVariableGroup = keyof typeof JOB_CARD_GROUP_DESCRIPTIONS

/**
 * Every CSS variable the job card reads, with what it colors and the color it
 * falls back to. Storybook uses it for the Controls panel and the docs page. A
 * using app sets any of these on a wrapper to recolor the cards inside it. The
 * component classes spell each name and fallback out because Tailwind needs
 * whole class names, so this list has to be kept in step with them by hand.
 */
export interface JobCardVariable {
  /** The CSS variable name, for example `--job-card-banner-bg`. */
  name: string
  /** The heading it sits under in the Controls panel and the docs table. */
  group: JobCardVariableGroup
  /** What it colors, in a few words. */
  description: string
  /** The color used when the variable isn't set, for example "blue 50". */
  fallback: string
}

const CARD_TONES: Record<JobCardTone, { bg: string; border: string }> = {
  success: { bg: "green 50", border: "green 400" },
  warning: { bg: "orange 50", border: "orange 400" },
  danger: { bg: "red 50", border: "red 400" },
  neutral: { bg: "gray 50", border: "gray 300" },
}

const BADGE_COLORS = [
  "gray",
  "yellow",
  "red",
  "orange",
  "green",
  "blue",
  "purple",
] satisfies JobCardColor[]

/** The parts of each pill tone that can be recolored, with their fallbacks. */
const PILL_FALLBACKS: Record<JobCardPillTone, Record<string, string>> = {
  critical: { bg: "red 500", text: "white" },
  warning: { bg: "yellow 300", text: "gray 900" },
  danger: { bg: "red 400", text: "white" },
  red: { bg: "red 200" },
  orange: { bg: "orange 200" },
  green: { bg: "green 200" },
  blue: { bg: "blue 200" },
  purple: { bg: "purple 200" },
  outline: { bg: "white", border: "gray 300", text: "gray 600" },
  dashed: { bg: "white", border: "gray 400", text: "gray 600" },
}

const PART_LABELS: Record<string, string> = {
  bg: "Background",
  border: "Border",
  text: "Text",
}

const variable = (
  suffix: string,
  group: JobCardVariableGroup,
  description: string,
  fallback: string,
): JobCardVariable => ({
  name: `--job-card-${suffix}`,
  group,
  description,
  fallback,
})

export const JOB_CARD_VARIABLES: JobCardVariable[] = [
  ...Object.entries(CARD_TONES).flatMap(([tone, colors]) => [
    variable(`${tone}-bg`, "Card tones", `Background of a ${tone} card`, colors.bg),
    variable(`${tone}-border`, "Card tones", `Border of a ${tone} card`, colors.border),
  ]),
  variable("summary-subtitle", "Text", "The subtitle", "gray 600"),
  variable("summary-details", "Text", "The detail lines", "gray 400"),
  variable("summary-stage", "Text", "The stage label (the dot comes from the job)", "gray 900"),
  variable("summary-description", "Text", "The description", "gray 700"),
  variable("summary-callout-bg", "Callouts", "Background of a callout box", "white"),
  variable("summary-callout-border", "Callouts", "Border of a callout box", "the theme border color"),
  ...BADGE_COLORS.map((color) =>
    variable(`badge-${color}-bg`, "Badges", `Background of a ${color} badge`, `${color} 300`),
  ),
  ...Object.entries(PILL_FALLBACKS).flatMap(([tone, parts]) =>
    Object.entries(parts).map(([part, fallback]) =>
      variable(`pill-${tone}-${part}`, "Pills", `${PART_LABELS[part]} of a ${tone} pill`, fallback),
    ),
  ),
  variable("banner-bg", "Banner", "Background of the banner bar", "blue 50"),
  variable("banner-border", "Banner", "Border of the banner bar", "blue 300"),
  variable("banner-text", "Banner", "Text of the banner bar", "gray 600"),
  variable("action-bg", "Action button", "Background of the action button", "white"),
  variable("action-border", "Action button", "Border of the action button", "gray 300"),
  variable("action-text", "Action button", "Text of the action button", "gray 700"),
  variable("action-hover-bg", "Action button", "Background while hovering", "gray 50"),
]
