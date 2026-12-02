import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Flag, GripVertical, Lock, PackagePlus, Zap } from "lucide-react"
import type { CSSProperties, ReactNode } from "react"
import { expect, fn, userEvent, within } from "storybook/test"
import { JobCard } from "./JobCard"
import type { JobCardColor, JobCardData, JobCardPillTone } from "./JobCardTypes"
import { JobCardDocsPage } from "./JobCardDocsPage"
import { expectColor, toVariableStyle } from "./jobCardStoryHelpers"
import { JOB_CARD_VARIABLES } from "./jobCardVariables"

const baseJob: JobCardData = {
  title: "PO-1001",
  subtitle: "Acme Co",
}

/** A job with every field filled in. Used by the Everything and Playground stories. */
const fullJob: JobCardData = {
  title: "PO-1001",
  subtitle: "Acme Co",
  tone: "warning",
  stage: { label: "In progress", color: "#d97706" },
  details: ["Created: 29 Oct 2026", "Created by: Sam Jones"],
  description: "Brass connector, 40 off",
  callouts: ["Line 2: 40% (loaded 29 Oct)"],
  badge: { label: "Gold", color: "yellow" },
  pills: [
    { label: "Urgent", tone: "critical", icon: <Zap aria-hidden="true" />, priority: true },
    { label: "Flagged", tone: "warning", icon: <Flag aria-hidden="true" />, priority: true },
    { label: "Internal", tone: "blue" },
    { label: "Locked", tone: "outline", icon: <Lock aria-hidden="true" /> },
  ],
  banner: { label: "2 items need setting up", icon: <PackagePlus aria-hidden="true" /> },
}

// Controls send edited args through JSON, which turns an icon into an empty
// object and crashes the render. So the Playground's `job` carries no icons and
// puts them back by label when it renders.
const PILL_ICONS: Record<string, ReactNode> = {
  Urgent: <Zap aria-hidden="true" />,
  Flagged: <Flag aria-hidden="true" />,
  Locked: <Lock aria-hidden="true" />,
}
const BANNER_ICON = <PackagePlus aria-hidden="true" />

const withoutIcons = (job: JobCardData): JobCardData => ({
  ...job,
  pills: job.pills?.map((pill) => ({ ...pill, icon: undefined })),
  banner: job.banner && { ...job.banner, icon: undefined },
})

const withIcons = (job: JobCardData): JobCardData => ({
  ...job,
  pills: job.pills?.map((pill) => ({ ...pill, icon: PILL_ICONS[pill.label] })),
  banner: job.banner && { ...job.banner, icon: BANNER_ICON },
})

const meta = {
  title: "Components/JobCard",
  component: JobCard,
  tags: ["autodocs"],
  parameters: { docs: { page: JobCardDocsPage } },
  args: {
    job: baseJob,
    onClick: fn(),
  },
  // The content args hold React nodes, which Controls can't edit directly, so
  // each offers a few ready-made examples to pick from.
  argTypes: {
    job: { control: "object" },
    action: { control: "object" },
    leadingContent: {
      control: "select",
      options: ["none", "checkbox", "grip icon"],
      mapping: {
        none: undefined,
        checkbox: <input type="checkbox" aria-label="Select job" />,
        "grip icon": <GripVertical aria-hidden="true" className="h-4 w-4 text-gray-400" />,
      },
    },
    expandedContent: {
      control: "select",
      options: ["none", "note", "list"],
      mapping: {
        none: undefined,
        note: <p className="mt-3 text-xs text-gray-600">Waiting on a customer reply.</p>,
        list: (
          <ul className="mt-3 list-disc pl-5 text-xs text-gray-600">
            <li>Check the drawing</li>
            <li>Book the courier</li>
          </ul>
        ),
      },
    },
    className: { control: "select", options: ["", "mb-0", "shadow-lg", "opacity-70"] },
  },
  decorators: [
    (Story) => (
      <div className="w-96">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof JobCard>

export default meta
type Story = StoryObj<typeof meta>

/** Finds the card itself, so a story can check its classes. */
const getCard = (canvasElement: HTMLElement) =>
  canvasElement.querySelector<HTMLElement>('[data-slot="card"]')!

/** The plainest card: just a title. Without `onClick` it isn't clickable. */
export const TitleOnly: Story = {
  args: { job: { title: "PO-1001" }, onClick: undefined },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("PO-1001")).toBeInTheDocument()
    await expect(getCard(canvasElement)).not.toHaveClass("cursor-pointer")
    await expectColor(getCard(canvasElement), "borderTopColor", "var(--color-gray-300)")
    await expectColor(getCard(canvasElement), "backgroundColor", "var(--color-gray-50)")
  },
}

/** A title and a subtitle. With `onClick` the card shows a pointer. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText("PO-1001")).toBeInTheDocument()
    await expect(canvas.getByText("Acme Co")).toBeInTheDocument()
    await expect(getCard(canvasElement)).toHaveClass("cursor-pointer")
  },
}

/** Clicking anywhere on the card calls `onClick`. */
export const Clickable: Story = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByText("PO-1001"))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
}

/** `success` is green. */
export const ToneSuccess: Story = {
  args: { job: { ...baseJob, tone: "success" } },
  play: async ({ canvasElement }) => {
    await expectColor(getCard(canvasElement), "borderTopColor", "var(--color-green-400)")
    await expectColor(getCard(canvasElement), "backgroundColor", "var(--color-green-50)")
  },
}

/** `warning` is orange. */
export const ToneWarning: Story = {
  args: { job: { ...baseJob, tone: "warning" } },
  play: async ({ canvasElement }) => {
    await expectColor(getCard(canvasElement), "borderTopColor", "var(--color-orange-400)")
    await expectColor(getCard(canvasElement), "backgroundColor", "var(--color-orange-50)")
  },
}

/** `danger` is red. */
export const ToneDanger: Story = {
  args: { job: { ...baseJob, tone: "danger" } },
  play: async ({ canvasElement }) => {
    await expectColor(getCard(canvasElement), "borderTopColor", "var(--color-red-400)")
    await expectColor(getCard(canvasElement), "backgroundColor", "var(--color-red-50)")
  },
}

/** `neutral` is grey, and is the default. */
export const ToneNeutral: Story = {
  args: { job: { ...baseJob, tone: "neutral" } },
  play: async ({ canvasElement }) => {
    await expectColor(getCard(canvasElement), "borderTopColor", "var(--color-gray-300)")
    await expectColor(getCard(canvasElement), "backgroundColor", "var(--color-gray-50)")
  },
}

/** The stage sits top right beside a dot in any CSS colour. */
export const WithStage: Story = {
  args: { job: { ...baseJob, stage: { label: "In progress", color: "#d97706" } } },
  play: async ({ canvasElement }) => {
    const label = within(canvasElement).getByText("In progress")
    await expect(label).toBeInTheDocument()
    await expect(label.previousElementSibling).toHaveStyle({ backgroundColor: "#d97706" })
  },
}

/** Without a colour the dot is grey. */
export const StageDefaultColor: Story = {
  args: { job: { ...baseJob, stage: { label: "Waiting" } } },
  play: async ({ canvasElement }) => {
    const label = within(canvasElement).getByText("Waiting")
    await expect(label.previousElementSibling).toHaveStyle({ backgroundColor: "#6b7280" })
  },
}

const SLOT_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// Slots 1 to 7 start as the old named colors, 8 to 10 start grey.
const SLOT_COLORS = ["gray", "yellow", "red", "orange", "green", "blue", "purple", "gray", "gray", "gray"]

/** A stage can name a numbered slot, `dot1` to `dot10`. Each slot has its own variable, so a parent decides what it looks like. */
export const AllStageDotSlots: Story = {
  render: (args) => (
    <div className="space-y-3">
      {SLOT_NUMBERS.map((slot) => (
        <JobCard
          key={slot}
          {...args}
          job={{ ...baseJob, title: `Stage slot ${slot}`, stage: { label: `dot${slot}`, color: `dot${slot}` } }}
        />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const slot of SLOT_NUMBERS) {
      await expectColor(
        canvas.getByText(`dot${slot}`, { selector: "span" }).previousElementSibling as HTMLElement,
        "backgroundColor",
        `var(--color-${SLOT_COLORS[slot - 1]}-500)`,
      )
    }
  },
}

/** Without a color the dot takes `--job-card-summary-stage-dot`. Here a wrapper sets it, so the dot is purple. */
export const StageDotDefaultFromVariable: Story = {
  args: { job: { ...baseJob, stage: { label: "Waiting" } } },
  decorators: [
    (Story) => (
      <div style={{ "--job-card-summary-stage-dot": "rgb(128, 0, 128)" } as CSSProperties}>
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const label = within(canvasElement).getByText("Waiting")
    await expectColor(label.previousElementSibling as HTMLElement, "backgroundColor", "rgb(128, 0, 128)")
  },
}

/**
 * A slot follows its own variable. A wrapper sets slot 2, so `dot2` changes,
 * and so does the old name `yellow`, which is an alias for slot 2. Slot 3 is untouched.
 */
export const StageDotSlotFromVariable: Story = {
  render: (args) => (
    <div style={{ "--job-card-summary-stage-dot-2": "rgb(0, 0, 255)" } as CSSProperties}>
      <JobCard {...args} job={{ ...baseJob, title: "Slot", stage: { label: "Slot two", color: "dot2" } }} />
      <JobCard {...args} job={{ ...baseJob, title: "Alias", stage: { label: "Old name", color: "yellow" } }} />
      <JobCard {...args} job={{ ...baseJob, title: "Other", stage: { label: "Slot three", color: "dot3" } }} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const dot = (label: string) =>
      canvas.getByText(label, { selector: "span" }).previousElementSibling as HTMLElement
    await expectColor(dot("Slot two"), "backgroundColor", "rgb(0, 0, 255)")
    await expectColor(dot("Old name"), "backgroundColor", "rgb(0, 0, 255)")
    await expectColor(dot("Slot three"), "backgroundColor", "var(--color-red-500)")
  },
}

/** Short grey lines, such as who created the job and when. */
export const WithDetails: Story = {
  args: {
    job: { ...baseJob, details: ["Created: 29 Oct 2026", "Created by: Sam Jones"] },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText("Created: 29 Oct 2026")).toBeInTheDocument()
    await expect(canvas.getByText("Created by: Sam Jones")).toBeInTheDocument()
  },
}

/** A description of the work, in italics. */
export const WithDescription: Story = {
  args: { job: { ...baseJob, description: "Brass connector, 40 off" } },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("Brass connector, 40 off")).toBeInTheDocument()
  },
}

/** Bordered boxes of text, one per line. */
export const WithCallouts: Story = {
  args: {
    job: { ...baseJob, callouts: ["Line 2: 40% (loaded 29 Oct)", "Line 5: 25% (loaded 30 Oct)"] },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText(/Line 2: 40%/)).toBeInTheDocument()
    await expect(canvas.getByText(/Line 5: 25%/)).toBeInTheDocument()
  },
}

/** A colour block beside the pills. */
export const WithBadge: Story = {
  args: { job: { ...baseJob, badge: { label: "Gold", color: "yellow" } } },
  play: async ({ canvasElement }) => {
    await expectColor(within(canvasElement).getByText("Gold"), "backgroundColor", "var(--color-yellow-300)")
  },
}

/** A badge can name a numbered slot, `badge1` to `badge10`, with its own variable. */
export const AllBadgeSlots: Story = {
  render: (args) => (
    <div className="space-y-3">
      {SLOT_NUMBERS.map((slot) => (
        <JobCard
          key={slot}
          {...args}
          job={{ ...baseJob, title: `Badge slot ${slot}`, badge: { label: `badge${slot}`, color: `badge${slot}` } }}
        />
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const slot of SLOT_NUMBERS) {
      await expectColor(
        canvas.getByText(`badge${slot}`),
        "backgroundColor",
        `var(--color-${SLOT_COLORS[slot - 1]}-300)`,
      )
    }
  },
}

/** A badge slot follows its own variable, and so does the old color name that aliases it. Here `--job-card-badge-2-bg` is changed. */
export const BadgeSlotFromVariable: Story = {
  render: (args) => (
    <div style={{ "--job-card-badge-2-bg": "rgb(0, 0, 255)" } as CSSProperties}>
      <JobCard {...args} job={{ ...baseJob, title: "Slot", badge: { label: "Slot two", color: "badge2" } }} />
      <JobCard {...args} job={{ ...baseJob, title: "Alias", badge: { label: "Old name", color: "yellow" } }} />
      <JobCard {...args} job={{ ...baseJob, title: "Other", badge: { label: "Slot three", color: "badge3" } }} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expectColor(canvas.getByText("Slot two"), "backgroundColor", "rgb(0, 0, 255)")
    await expectColor(canvas.getByText("Old name"), "backgroundColor", "rgb(0, 0, 255)")
    await expectColor(canvas.getByText("Slot three"), "backgroundColor", "var(--color-red-300)")
  },
}

/** Every old badge color name. They still work, as aliases for slots 1 to 7. */
export const AllBadgeColors: Story = {
  render: (args) => (
    <div className="space-y-3">
      {(["gray", "yellow", "red", "orange", "green", "blue", "purple"] satisfies JobCardColor[]).map(
        (color) => (
          <JobCard
            key={color}
            {...args}
            job={{ ...baseJob, title: `Badge example ${color}`, badge: { label: color, color } }}
          />
        ),
      )}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expectColor(canvas.getByText("gray"), "backgroundColor", "var(--color-gray-300)")
    await expectColor(canvas.getByText("purple"), "backgroundColor", "var(--color-purple-300)")
  },
}

/** A grey badge. */
export const WithGrayBadge: Story = {
  args: { job: { ...baseJob, badge: { label: "Silver", color: "gray" } } },
  play: async ({ canvasElement }) => {
    await expectColor(within(canvasElement).getByText("Silver"), "backgroundColor", "var(--color-gray-300)")
  },
}

/** A badge can also take any CSS color, which the named color variables don't change. */
export const CustomBadgeColor: Story = {
  args: { job: { ...baseJob, badge: { label: "Custom", color: "#0ea5e9" } } },
  play: async ({ canvasElement }) => {
    await expectColor(within(canvasElement).getByText("Custom"), "backgroundColor", "#0ea5e9")
  },
}

/** Soft tinted pills. */
export const WithPills: Story = {
  args: {
    job: {
      ...baseJob,
      badge: { label: "Gold", color: "yellow" },
      pills: [
        { label: "Internal", tone: "blue" },
        { label: "Freight", tone: "orange" },
        { label: "Rework", tone: "red" },
      ],
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    for (const label of ["Internal", "Freight", "Rework"]) {
      await expect(canvas.getByText(label)).toBeInTheDocument()
    }
  },
}

/** Priority pills lead, split from the others by a rule. They can carry an icon. */
export const PriorityPills: Story = {
  args: {
    job: {
      ...baseJob,
      pills: [
        { label: "Urgent", tone: "critical", icon: <Zap aria-hidden="true" />, priority: true },
        { label: "Flagged", tone: "warning", icon: <Flag aria-hidden="true" />, priority: true },
        { label: "Fragile", tone: "purple" },
      ],
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText("Urgent").parentElement).toHaveClass("border-b")
    await expect(canvas.getByText("Fragile").parentElement).not.toHaveClass("border-b")
    await expect(canvas.getByText("Urgent").querySelector("svg")).not.toBeNull()
  },
}

/** With only priority pills there is nothing to split from, so no rule. */
export const OnlyPriorityPills: Story = {
  args: {
    job: {
      ...baseJob,
      pills: [{ label: "Urgent", tone: "critical", priority: true }],
    },
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("Urgent").parentElement).not.toHaveClass("border-b")
  },
}

/** Every pill tone side by side. */
export const AllPillTones: Story = {
  args: {
    job: {
      ...baseJob,
      pills: (
        [
          "critical",
          "warning",
          "danger",
          "red",
          "orange",
          "green",
          "blue",
          "purple",
          "outline",
          "dashed",
        ] satisfies JobCardPillTone[]
      ).map((tone) => ({ label: tone, tone })),
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expectColor(canvas.getByText("critical"), "backgroundColor", "var(--color-red-500)")
    await expectColor(canvas.getByText("warning"), "backgroundColor", "var(--color-yellow-300)")
    await expectColor(canvas.getByText("danger"), "backgroundColor", "var(--color-red-400)")
    await expect(canvas.getByText("dashed")).toHaveClass("border-dashed")
  },
}

/** A pale blue notice bar across the bottom, with a border that holds up on any card tone. */
export const WithBanner: Story = {
  args: {
    job: {
      ...baseJob,
      banner: { label: "3 items need setting up", icon: <PackagePlus aria-hidden="true" /> },
    },
  },
  play: async ({ canvasElement }) => {
    const banner = within(canvasElement).getByText("3 items need setting up")
    await expectColor(banner, "backgroundColor", "var(--color-blue-50)")
    await expectColor(banner, "borderTopColor", "var(--color-blue-300)")
    await expectColor(banner, "color", "var(--color-gray-600)")
    await expect(banner).not.toHaveClass("font-bold")
    await expect(banner.querySelector("svg")).not.toBeNull()
  },
}

/** A button at the bottom. Clicking it doesn't also click the card. */
export const WithAction: Story = {
  args: { action: { label: "↻ Send back for another run", onClick: fn() } },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole("button", { name: /send back/i }))
    await expect(args.action?.onClick).toHaveBeenCalledOnce()
    await expect(args.onClick).not.toHaveBeenCalled()
  },
}

/** While the action is saving, the button is disabled. */
export const ActionDisabled: Story = {
  args: { action: { label: "Send back", onClick: fn(), disabled: true } },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("button", { name: "Send back" })).toBeDisabled()
  },
}

/** Content before the title, for example a checkbox. */
export const WithLeadingContent: Story = {
  args: { leadingContent: <input type="checkbox" aria-label="Select job" /> },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("checkbox", { name: "Select job" })).toBeInTheDocument()
  },
}

/** Leading content can be any node, for example a drag handle icon. */
export const WithLeadingIcon: Story = {
  args: { leadingContent: <GripVertical aria-label="Drag to reorder" className="h-4 w-4 text-gray-400" /> },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByLabelText("Drag to reorder")).toBeInTheDocument()
  },
}

/** Extra content at the very bottom. */
export const WithExpandedContent: Story = {
  args: { expandedContent: <p className="mt-3 text-xs">Extra detail, shown when expanded.</p> },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText(/Extra detail/)).toBeInTheDocument()
  },
}

/** `className` adds to the card's classes, for example to remove its bottom margin. */
export const CustomClassName: Story = {
  args: { className: "mb-0" },
  play: async ({ canvasElement }) => {
    await expect(getCard(canvasElement)).toHaveClass("mb-0")
  },
}

/** Every part at once. */
export const Everything: Story = {
  args: {
    job: fullJob,
    action: { label: "↻ Send back for another run", onClick: fn() },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText("PO-1001")).toBeInTheDocument()
    await expect(canvas.getByText("Locked")).toBeInTheDocument()
    await expect(canvas.getByText("2 items need setting up")).toBeInTheDocument()
    await expect(canvas.getByRole("button", { name: /send back/i })).toBeInTheDocument()
  },
}

/**
 * Every arg filled in, so the Controls panel shows an example of each one.
 * Change any of them to see the card respond: edit the `job` and `action`
 * objects, pick a leading or expanded content example, or add a class name.
 */
export const Playground: Story = {
  render: (args) => <JobCard {...args} job={withIcons(args.job)} />,
  args: {
    job: withoutIcons(fullJob),
    action: { label: "↻ Send back for another run", onClick: fn() },
    leadingContent: "checkbox" as never,
    expandedContent: "note" as never,
    className: "shadow-lg",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // The select options above are mapped to real content.
    await expect(canvas.getByRole("checkbox", { name: "Select job" })).toBeInTheDocument()
    await expect(canvas.getByText("Waiting on a customer reply.")).toBeInTheDocument()
    await expect(getCard(canvasElement)).toHaveClass("shadow-lg")
    // The icons are put back by label, because the job arg can't carry them.
    await expect(canvas.getByText("Urgent").querySelector("svg")).not.toBeNull()
    await expect(canvas.getByText("2 items need setting up").querySelector("svg")).not.toBeNull()
  },
}

/**
 * Every colour variable the card reads, as a colour picker in the Controls
 * panel, grouped by part. Pick a colour to set that variable on a wrapper, the
 * same way a using app would. A variable you haven't set keeps its default.
 */
export const ThemeVariables: Story = {
  args: {
    job: fullJob,
    action: { label: "↻ Send back for another run", onClick: fn() },
  },
  argTypes: Object.fromEntries(
    JOB_CARD_VARIABLES.map(({ name, group }) => [
      name,
      { name, control: "color", table: { category: group } },
    ]),
  ),
  decorators: [
    (Story, { args }) => (
      <div style={toVariableStyle(args as Record<string, unknown>)}>
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("PO-1001")).toBeInTheDocument()
  },
}

/**
 * **Test case.** Its colours are fixed so the check can compare them exactly,
 * so use Theme Variables to try your own.
 *
 * A using app recolours the cards by setting CSS variables on a wrapper, with
 * no props. Here the wrapper sets six of them:
 *
 * - `--job-card-success-bg`: red
 * - `--job-card-success-border`: blue
 * - `--job-card-badge-2-bg`: green (the badge uses the old name yellow, an alias for slot 2)
 * - `--job-card-banner-bg`: yellow
 * - `--job-card-banner-border`: purple
 * - `--job-card-action-bg`: dark blue-grey
 *
 * The test checks the card, badge, banner and button show those colours. It
 * also checks that anything left unset keeps its default: the banner text is
 * still grey.
 */
export const ParentOverrides: Story = {
  name: "Parent Overrides (test case)",
  args: {
    job: {
      ...fullJob,
      tone: "success",
      badge: { label: "Gold", color: "yellow" },
    },
    action: { label: "↻ Send back for another run", onClick: fn() },
  },
  decorators: [
    (Story) => (
      <div
        style={
          {
            "--job-card-success-bg": "rgb(255, 0, 0)",
            "--job-card-success-border": "rgb(0, 0, 255)",
            "--job-card-badge-2-bg": "rgb(0, 128, 0)",
            "--job-card-banner-bg": "rgb(255, 255, 0)",
            "--job-card-banner-border": "rgb(128, 0, 128)",
            "--job-card-action-bg": "rgb(10, 20, 30)",
          } as CSSProperties
        }
      >
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = getCard(canvasElement)
    await expectColor(card, "backgroundColor", "rgb(255, 0, 0)")
    await expectColor(card, "borderTopColor", "rgb(0, 0, 255)")
    await expectColor(canvas.getByText("Gold"), "backgroundColor", "rgb(0, 128, 0)")
    const banner = canvas.getByText("2 items need setting up")
    await expectColor(banner, "backgroundColor", "rgb(255, 255, 0)")
    await expectColor(banner, "borderTopColor", "rgb(128, 0, 128)")
    // Not set by the parent, so it keeps the default.
    await expectColor(banner, "color", "var(--color-gray-600)")
    await expectColor(
      canvas.getByRole("button", { name: /send back/i }),
      "backgroundColor",
      "rgb(10, 20, 30)",
    )
  },
}
