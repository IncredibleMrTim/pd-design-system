import { cn } from "@/lib/utils"
import type { JobCardBanner } from "./JobCardTypes"

/**
 * A notice bar across the bottom of a card: pale blue with a stronger border,
 * so it holds up on every card tone. Blue because green, orange, red and grey
 * are card tones, and red also means urgent.
 */

export const JobCardBannerBar = ({ banner }: { banner: JobCardBanner }) => (
  <div
    className={cn(
      "mt-3 flex items-center gap-2 rounded border px-3 py-1.5 text-xs shadow [&>svg]:h-4 [&>svg]:w-4",
      "bg-(--job-card-banner-bg,var(--color-blue-50))",
      "border-(--job-card-banner-border,var(--color-blue-300))",
      "text-(--job-card-banner-text,var(--color-gray-600))",
    )}
  >
    {banner.icon}
    {banner.label}
  </div>
)
