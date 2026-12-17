export const siteConfig = {
  name: "Relic UI",
  description:
    "Open-source collection of tactile, animated React components built with Tailwind CSS and Motion for shadcn/ui. Install with one CLI command.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.relicui.xyz",
  github: "https://github.com/relicui/relic-ui",
  x: {
    handle: "Shubham_Techi9",
    url: "https://x.com/Shubham_Techi9",
  },
  // Shown in the footer and on the legal pages.
  supportEmail: "tambeshubham2004@gmail.com" as string | undefined,

  // Used by the Privacy Policy, Terms of Service and LICENSE page.
  operator: "Shubham Tambe",
  country: "India",
  license: "MIT License",
  // Shown on the legal pages. Update it whenever you change them.
  legalUpdated: "November 23, 2026",
  // Used as "last modified" in the sitemap. Update it when you ship changes.
  contentUpdated: "2026-12-17",
}
