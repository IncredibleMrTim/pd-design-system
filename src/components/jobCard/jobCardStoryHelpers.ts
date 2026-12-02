import type { CSSProperties } from "react"
import { expect } from "storybook/test"
import { JOB_CARD_VARIABLES } from "./jobCardVariables"

/**
 * What a CSS colour resolves to in this browser. The card's colours come from
 * variables with palette fallbacks, so stories compare real colours rather than
 * class names.
 */
export const resolveColor = (value: string) => {
  const probe = document.createElement("div")
  probe.style.color = value
  document.body.appendChild(probe)
  const resolved = getComputedStyle(probe).color
  probe.remove()
  return resolved
}

type ColorProperty = "backgroundColor" | "borderTopColor" | "color"

/** Checks one colour of an element against a palette colour or any CSS colour. */
export const expectColor = (
  element: HTMLElement,
  property: ColorProperty,
  expected: string,
) => expect(getComputedStyle(element)[property]).toBe(resolveColor(expected))

/** Turns the variable controls into the inline style a parent wrapper would carry. */
export const toVariableStyle = (args: Record<string, unknown>): CSSProperties => {
  const style: Record<string, string> = {}
  for (const { name } of JOB_CARD_VARIABLES) {
    const value = args[name]
    if (typeof value === "string" && value !== "") style[name] = value
  }
  return style as CSSProperties
}
