import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms and Conditions of sale and use for ${siteConfig.name} (${siteConfig.domain}).`,
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6">
        <div className="mb-6 border-b border-[var(--border-subtle)] pb-4">
          <p className="font-mono-tech text-[11px] font-medium tracking-wider text-[var(--accent-primary)] uppercase">
            Legal Documentation
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">
            Terms and Conditions
          </h1>
          <p className="font-mono-tech mt-1 text-xs text-[var(--text-secondary)]">
            Effective Date: December 1, 2026 | Entity: {siteConfig.legalEntity}
          </p>
        </div>

        <div className="space-y-6 text-sm leading-relaxed text-[var(--text-secondary)]">
          <section className="space-y-2">
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing {siteConfig.domain} or placing an order with{" "}
              {siteConfig.legalEntity}, you agree to these Terms and Conditions.
              If you are purchasing hardware on behalf of a company or studio,
              you represent that you have authority to bind that organization.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              2. Specifications, Pricing, and Lead Times
            </h2>
            <p>
              All prices are listed in Indian Rupees (INR) and exclude
              applicable shipping fees and regional taxes unless otherwise
              noted. Published mass, dimensions, and electrical ratings reflect
              standard manufacturing tolerances. Lead times shown on backorder
              items indicate estimated dispatch windows in business days from{" "}
              {siteConfig.headquarters}.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              3. Returns and Hardware Warranty
            </h2>
            <p>
              Unused hardware in original packaging may be returned within 30
              calendar days of delivery for a refund or replacement. All milled
              enclosures and electronic assemblies carry a 2-year limited
              warranty covering defects in materials and workmanship under
              normal studio and laboratory operation.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-[var(--text-primary)]">
              4. Limitation of Liability and Governing Law
            </h2>
            <p>
              To the extent permitted by law, {siteConfig.legalEntity} is not
              liable for indirect, incidental, or consequential damages arising
              from equipment downtime or improper installation. These terms are
              governed by the laws of the State of Oregon, without regard to
              conflict-of-law rules. Questions may be directed to{" "}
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
