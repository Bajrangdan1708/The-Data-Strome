export const siteConfig = {
  name: "Kestrel Hardware",
  shortName: "KESTREL",
  domain: process.env.NEXT_PUBLIC_CUSTOM_DOMAIN ?? "kestrelhardware.com",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kestrelhardware.com",
  description:
    "Precision workstation hardware, studio audio instruments, and milled aluminum desktop components.",
  supportEmail: "support@kestrelhardware.com",
  legalEntity: "Kestrel Hardware Co.",
  headquarters: "Portland, Oregon",
} as const;
