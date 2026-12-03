import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 px-4 py-8 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center sm:px-6">
        <div className="space-y-1">
          <p className="font-mono-tech font-semibold text-[var(--text-primary)]">
            {siteConfig.legalEntity}
          </p>
          <p>
            {siteConfig.headquarters} | Domain: {siteConfig.domain} | Support:{" "}
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="underline hover:text-[var(--text-primary)]"
            >
              {siteConfig.supportEmail}
            </a>
          </p>
        </div>

        <nav
          aria-label="Legal and site navigation"
          className="flex flex-wrap items-center gap-5 font-medium"
        >
          <Link href="/" className="hover:text-[var(--text-primary)]">
            Catalog
          </Link>
          <Link href="/privacy" className="hover:text-[var(--text-primary)]">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-[var(--text-primary)]">
            Terms and Conditions
          </Link>
        </nav>
      </div>
    </footer>
  );
}
