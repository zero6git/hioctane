import { LegalDocumentLayout } from "@/components/layout/legal-document-layout";
import { LEGAL_CONTACT_EMAIL, SITE_URL } from "@/lib/site-config";
import type { Metadata } from "next";
import Link from "next/link";

const title = "Terms of Use | HiOctane";
const description =
  "Terms governing your use of the HiOctane website and related marketing materials.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/terms`,
    siteName: "HiOctane",
    type: "website",
  },
};

export default function TermsPage() {
  return (
    <LegalDocumentLayout
      title="Terms of Use"
      description="By using this website, you agree to these terms. Separate agreements apply if you become a HiOctane client."
    >
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          1. Agreement
        </h2>
        <p>
          These Terms of Use (“Terms”) govern your access to and use of the
          HiOctane website and content made available through it (collectively,
          the “Site”). By using the Site, you agree to these Terms. If you do
          not agree, do not use the Site.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          2. The Site is informational
        </h2>
        <p>
          The Site describes HiOctane’s services in general terms. Nothing on the
          Site is an offer to contract, a guarantee of results, or professional
          advice (legal, financial, or otherwise). Any engagement is subject to a
          separate written agreement, scope, and fees.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          3. Acceptable use
        </h2>
        <p>You agree not to:</p>
        <ul className="list-disc space-y-2 pl-5 text-white/80">
          <li>
            Use the Site in any way that violates law or infringes others’
            rights;
          </li>
          <li>
            Attempt to gain unauthorized access to our systems, other users, or
            third-party services linked from the Site;
          </li>
          <li>
            Interfere with or disrupt the Site, including by introducing malware
            or excessive automated traffic;
          </li>
          <li>
            Scrape, harvest, or collect data from the Site in bulk without our
            prior written consent, except as allowed by applicable law.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          4. Intellectual property
        </h2>
        <p>
          The Site, including text, graphics, logos, layout, and other materials,
          is owned by HiOctane or our licensors and is protected by intellectual
          property laws. You may view and print reasonable portions for personal,
          non-commercial use. You may not copy, modify, distribute, or create
          derivative works from the Site except as expressly permitted by us in
          writing.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          5. Third-party links
        </h2>
        <p>
          The Site may link to third-party websites or tools (for example
          scheduling providers). We are not responsible for their content,
          practices, or availability. Your use of third-party services is at your
          own risk and subject to their terms.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          6. Disclaimer of warranties
        </h2>
        <p>
          THE SITE IS PROVIDED “AS IS” AND “AS AVAILABLE.” TO THE MAXIMUM EXTENT
          PERMITTED BY LAW, WE DISCLAIM ALL WARRANTIES, WHETHER EXPRESS,
          IMPLIED, OR STATUTORY, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY,
          FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT. WE DO
          NOT WARRANT THAT THE SITE WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE
          OF HARMFUL COMPONENTS.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          7. Limitation of liability
        </h2>
        <p>
          TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT WILL HiOctane OR
          OUR SUPPLIERS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL,
          CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS, DATA,
          GOODWILL, OR BUSINESS OPPORTUNITIES, ARISING OUT OF OR RELATED TO YOUR
          USE OF THE SITE, EVEN IF WE HAVE BEEN ADVISED OF THE POSSIBILITY OF
          SUCH DAMAGES. OUR AGGREGATE LIABILITY FOR ANY CLAIM ARISING OUT OF
          THESE TERMS OR THE SITE SHALL NOT EXCEED THE GREATER OF (A) ONE
          HUNDRED CANADIAN DOLLARS (CAD $100) OR (B) THE AMOUNTS YOU PAID US
          SPECIFICALLY FOR ACCESS TO THE SITE IN THE TWELVE (12) MONTHS BEFORE
          THE CLAIM (WHICH IS TYPICALLY ZERO FOR PUBLIC SITE VISITORS).
        </p>
        <p>
          Some jurisdictions do not allow certain limitations; in those cases,
          our liability is limited to the fullest extent permitted by law.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          8. Indemnity
        </h2>
        <p>
          You will defend and indemnify HiOctane and our affiliates, officers,
          and agents from any claims, damages, losses, or expenses (including
          reasonable legal fees) arising out of your misuse of the Site or
          violation of these Terms, to the extent permitted by law.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          9. Changes
        </h2>
        <p>
          We may modify these Terms at any time. We will post the updated Terms
          on the Site and update the “Last updated” date. Your continued use of
          the Site after changes constitutes acceptance of the revised Terms.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          10. Governing law and disputes
        </h2>
        <p>
          These Terms are governed by the laws of the Province of Ontario and
          the federal laws of Canada applicable therein, without regard to
          conflict-of-law rules. Courts in Toronto, Ontario, have exclusive
          jurisdiction over disputes arising from or related to these Terms or
          the Site, subject to mandatory consumer protections where you reside,
          if any.
        </p>
        <p>
          If you need a different governing law for your organization, say so in
          a signed services agreement; these Terms apply only to general website
          use.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold text-white sm:text-xl">
          11. Contact
        </h2>
        <p>
          Questions about these Terms:{" "}
          <a
            href={`mailto:${LEGAL_CONTACT_EMAIL}`}
            className="text-cyan-300 underline decoration-cyan-400/40 underline-offset-2 hover:text-cyan-200"
          >
            {LEGAL_CONTACT_EMAIL}
          </a>
          . Site:{" "}
          <a
            href={SITE_URL}
            className="text-cyan-300 underline decoration-cyan-400/40 underline-offset-2 hover:text-cyan-200"
          >
            {SITE_URL.replace(/^https?:\/\//, "")}
          </a>
          .
        </p>
      </section>

      <p className="text-sm text-white/55">
        See also{" "}
        <Link
          href="/privacy"
          className="text-cyan-300 underline decoration-cyan-400/40 underline-offset-2 hover:text-cyan-200"
        >
          Privacy Policy
        </Link>
        .
      </p>

      <section className="space-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-5 text-xs leading-relaxed text-white/50 sm:text-sm">
        <p>
          <strong className="text-white/70">Disclaimer.</strong> These Terms are
          a practical starting point. They are not a substitute for legal advice
          tailored to your business, clients, and jurisdiction. Have a lawyer
          review and adapt them before relying on them.
        </p>
      </section>
    </LegalDocumentLayout>
  );
}
