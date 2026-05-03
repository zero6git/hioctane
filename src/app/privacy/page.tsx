import { LegalDocumentLayout } from "@/components/layout/legal-document-layout";
import {
  BOOKING_URL,
  LEGAL_CONTACT_EMAIL,
  SITE_URL,
} from "@/lib/site-config";
import type { Metadata } from "next";
import Link from "next/link";

const title = "Privacy Policy | HiOctane";
const description =
  "How HiOctane collects, uses, and protects information when you use our website and services.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/privacy`,
    siteName: "HiOctane",
    type: "website",
  },
};

export default function PrivacyPage() {
  return (
    <LegalDocumentLayout
      title="Privacy Policy"
      description="This policy describes how we handle personal information in connection with this website and related scheduling."
    >
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          1. Who we are
        </h2>
        <p>
          HiOctane (“we”, “us”, “our”) operates the website at{" "}
          <a
            href={SITE_URL}
            className="text-cyan-300 underline decoration-cyan-400/40 underline-offset-2 hover:text-cyan-200"
          >
            {SITE_URL.replace(/^https?:\/\//, "")}
          </a>{" "}
          and related marketing pages. For privacy questions, contact us at{" "}
          <a
            href={`mailto:${LEGAL_CONTACT_EMAIL}`}
            className="text-cyan-300 underline decoration-cyan-400/40 underline-offset-2 hover:text-cyan-200"
          >
            {LEGAL_CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          2. What we collect
        </h2>
        <p>Depending on how you use the site, we may process:</p>
        <ul className="list-disc space-y-2 pl-5 text-white/80">
          <li>
            <strong className="text-white/90">Technical data</strong> — such as
            IP address, browser type, device type, general location derived from
            IP, pages viewed, and timestamps. This often comes from hosting and
            analytics tools.
          </li>
          <li>
            <strong className="text-white/90">Scheduling information</strong> —
            when you book through our Calendly link, Calendly collects the
            information you submit there (for example name, email, and answers
            you provide). We receive what Calendly shares with us according to
            your booking and their policies.
          </li>
          <li>
            <strong className="text-white/90">Communications</strong> — if you
            email us, we keep the content of that message and our reply as needed
            to respond and manage the relationship.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          3. How we use information
        </h2>
        <p>We use personal information to:</p>
        <ul className="list-disc space-y-2 pl-5 text-white/80">
          <li>Operate, secure, and improve the website;</li>
          <li>Understand aggregate usage (for example which pages are visited);</li>
          <li>Schedule and conduct calls or meetings you request;</li>
          <li>Communicate with you about services you have asked about;</li>
          <li>Comply with law and protect our legitimate interests, where applicable.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          4. Cookies and similar technologies
        </h2>
        <p>
          We and our service providers may use cookies, local storage, or
          similar technologies that are strictly necessary for the site to
          function, or that help us measure performance. You can control
          cookies through your browser settings; blocking some cookies may
          affect how parts of the site work.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          5. Third-party services
        </h2>
        <p>
          Parts of our site rely on vendors we do not control. Their use of
          your information is governed by their own policies. Examples may
          include:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-white/80">
          <li>
            <strong className="text-white/90">Calendly</strong> — scheduling at{" "}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-300 underline decoration-cyan-400/40 underline-offset-2 hover:text-cyan-200"
            >
              our booking page
            </a>
            . See Calendly’s privacy policy for details.
          </li>
          <li>
            <strong className="text-white/90">Hosting / infrastructure</strong> —
            for example Vercel or similar providers that serve the site and may
            log technical data.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          6. Retention
        </h2>
        <p>
          We keep information only as long as needed for the purposes above,
          unless a longer period is required by law. Retention periods can vary
          depending on the type of data and our relationship with you.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          7. Your rights
        </h2>
        <p>
          Depending on where you live, you may have rights to access, correct,
          delete, or restrict certain processing of your personal information,
          or to object to processing or to portability. To make a request, email{" "}
          <a
            href={`mailto:${LEGAL_CONTACT_EMAIL}`}
            className="text-cyan-300 underline decoration-cyan-400/40 underline-offset-2 hover:text-cyan-200"
          >
            {LEGAL_CONTACT_EMAIL}
          </a>
          . We may need to verify your identity before responding.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          8. International transfers
        </h2>
        <p>
          We may process or store information in countries other than your own.
          Where required, we use appropriate safeguards consistent with
          applicable law.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          9. Children
        </h2>
        <p>
          This site is not directed at children under 16, and we do not
          knowingly collect their personal information.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          10. Changes
        </h2>
        <p>
          We may update this policy from time to time. The “Last updated” date at
          the top reflects the latest version. Continued use of the site after
          changes means you accept the updated policy.
        </p>
      </section>

      <p className="text-sm text-white/55">
        See also{" "}
        <Link
          href="/terms"
          className="text-cyan-300 underline decoration-cyan-400/40 underline-offset-2 hover:text-cyan-200"
        >
          Terms of Use
        </Link>
        .
      </p>

      <section className="space-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-5 text-xs leading-relaxed text-white/50 sm:text-sm">
        <p>
          <strong className="text-white/70">Disclaimer.</strong> This policy is
          provided for transparency and may not cover every situation. It is not
          legal advice. Have qualified counsel review it for your jurisdiction,
          products, and data practices.
        </p>
      </section>
    </LegalDocumentLayout>
  );
}
