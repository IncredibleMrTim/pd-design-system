import {
  JOB_CARD_GROUP_DESCRIPTIONS,
  JOB_CARD_VARIABLES,
  type JobCardVariable,
} from "./jobCardVariables"

/** The variables, split under their group headings in list order. */
const groupVariables = () => {
  const groups = new Map<JobCardVariable["group"], JobCardVariable[]>()
  for (const variable of JOB_CARD_VARIABLES) {
    groups.set(variable.group, [...(groups.get(variable.group) ?? []), variable])
  }
  return [...groups.entries()]
}

/**
 * An open and close panel for the Storybook docs page, listing every CSS
 * variable the card reads, what it colors and what it falls back to. It is for
 * documentation only and is not exported from the package.
 */
export const JobCardVariablesTable = () => (
  <details className="my-8 rounded-lg border border-gray-300">
    <summary className="cursor-pointer px-4 py-3 text-base font-semibold">
      CSS variables ({JOB_CARD_VARIABLES.length})
    </summary>
    <div className="space-y-6 px-4 pb-4">
      <p className="text-sm">
        Set any of these on a wrapper around the cards to recolor them, with no
        props. Each one that isn&apos;t set keeps the color in the last column.
        Any CSS color works, for example{" "}
        <code>--job-card-banner-bg: #fef3c7</code>.
      </p>
      {groupVariables().map(([group, variables]) => (
        <section key={group}>
          <h4 className="text-sm font-semibold">{group}</h4>
          <p className="mb-2 mt-1 text-sm text-gray-600">
            {JOB_CARD_GROUP_DESCRIPTIONS[group]}
          </p>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-300">
                <th className="py-1 pr-4 font-medium">Variable</th>
                <th className="py-1 pr-4 font-medium">Sets</th>
                <th className="py-1 font-medium">Default</th>
              </tr>
            </thead>
            <tbody>
              {variables.map(({ name, description, fallback }) => (
                <tr key={name} className="border-b border-gray-200">
                  <td className="py-1 pr-4 align-top">
                    <code>{name}</code>
                  </td>
                  <td className="py-1 pr-4 align-top">{description}</td>
                  <td className="py-1 align-top">{fallback}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  </details>
)
