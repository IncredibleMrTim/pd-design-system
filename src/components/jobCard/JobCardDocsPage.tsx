import {
  Controls,
  Description,
  Primary,
  Stories,
  Subtitle,
  Title,
} from "@storybook/addon-docs/blocks"
import { JobCardVariablesTable } from "./JobCardVariablesTable"

/**
 * The JobCard docs page: Storybook's standard layout, with the CSS variables
 * panel after the props table. A custom page is the only way to add a block in
 * the middle of an autodocs page.
 */
export const JobCardDocsPage = () => (
  <>
    <Title />
    <Subtitle />
    <Description />
    <Primary />
    <Controls />
    <JobCardVariablesTable />
    <Stories />
  </>
)
