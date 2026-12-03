import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name} (${siteConfig.domain}).`,
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6">
        <div className="mb-6 border-b border-[var(--border-subtle)] pb-4">
          <p className="font-mono-tech text-[11px] font-medium tracking-wider text-[var(--accent-primary)] uppercase">
            Legal Documentation
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">
            Privacy Policy
          </h1>
          <p className="font-mono-tech mt-1 text-xs text-[var(--text-secondary)]">
            Effective Date: December 1, 2026 | Entity: {siteConfig.legalEntity}
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-[var(--text-secondary)]">
          <section className="space-y-2">
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              1. Scope and Information Collected
            </h2>
            <p>
              This Privacy Policy describes how {siteConfig.legalEntity} collects
              and processes information when you browse {siteConfig.domain} or
              submit a hardware order inquiry. We collect only the contact,
              billing, and shipping details you voluntarily provide when placing
              an order or contacting support.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              2. Browser Storage and Preferences
            </h2>
            <p>
              Our storefront stores your display theme preference (light or
              dark mode) locally in your browser under the key{" "}
              <code className="font-mono-tech bg-[var(--bg-muted)] px-1 py-0.5 text-xs text-[var(--text-primary)]">
                kestrel-theme
              </code>
              . Active cart selections, saved hardware lists, and filter
              parameters are managed in memory by the client application state.
              We do not run third-party advertising trackers or cross-site
              behavioral profiling scripts.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              3. How We Use Information
            </h2>
            <p>
              Information submitted to {siteConfig.legalEntity} is used strictly
              to fulfill hardware orders, provide warranty or calibration
              support, issue invoices, and comply with applicable tax and
              commercial recordkeeping obligations. We do not sell, rent, or
              trade customer records to data brokers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              4. Data Retention and Access Requests
            </h2>
            <p>
              Transaction records are retained for the period required by
              commercial accounting law. You may request access to, correction
              of, or deletion of personal contact data by writing to{" "}
              <a
                href={`mailto:${siteConfig.supportEmail}`}
                className="text-[var(--text-primary)] underline"
              >
                {siteConfig.supportEmail}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-10 border-t border-[var(--border-subtle)] pt-6">
          <Link
            href="/"
            className="inline-block rounded-[2px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
          >
            Return to Catalog
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
