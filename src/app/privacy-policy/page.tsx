import type { Metadata } from "next";
import { LegalShell } from "@/components/layout/LegalShell";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your personal data, and your rights under UK GDPR.`,
};

export default function PrivacyPolicyPage() {
  return (
    <LegalShell title="Privacy Policy">
      <section>
        <h2>1. Who we are</h2>
        <p>
          This website is operated at {site.domain} (&quot;we&quot;, &quot;us&quot;,
          &quot;our&quot;). We are a comparison and information website for UK
          online casinos. This policy explains what personal data we collect when
          you use the site, how we use it, and the rights you have under the UK
          General Data Protection Regulation (UK GDPR) and the Data Protection Act
          2018.
        </p>
      </section>
      <section>
        <h2>2. Data we collect</h2>
        <ul>
          <li>
            <strong>Usage data:</strong> pages visited, links clicked, approximate
            location (country/region level), device and browser type, collected via
            analytics cookies where you have consented.
          </li>
          <li>
            <strong>Contact data:</strong> your email address and message contents
            when you contact us voluntarily.
          </li>
          <li>
            <strong>Technical data:</strong> IP addresses and server logs retained
            for security and fraud prevention.
          </li>
        </ul>
        <p>
          We do not collect payment information, gambling account details or any
          special category data. We do not knowingly collect data from anyone under
          18, and this website is not intended for them.
        </p>
      </section>
      <section>
        <h2>3. How we use your data</h2>
        <ul>
          <li>To operate, secure and improve the website (legitimate interests).</li>
          <li>To respond to your enquiries (legitimate interests).</li>
          <li>To measure content performance via analytics (consent).</li>
          <li>To comply with legal obligations.</li>
        </ul>
        <p>We do not sell personal data to third parties.</p>
      </section>
      <section>
        <h2>4. Affiliate links</h2>
        <p>
          When you click a link to a casino, the destination site may set its own
          cookies and record that you arrived from our website so that commission
          can be attributed. Once you leave our site, the operator&apos;s own
          privacy policy applies. We receive aggregate, non-identifying reporting
          from partners; we do not receive your name, account details or betting
          activity.
        </p>
      </section>
      <section>
        <h2>5. Sharing and retention</h2>
        <p>
          We share data only with service providers who help us run the site
          (hosting, analytics, email), under contracts that restrict how they may
          use it. Contact emails are retained for up to 24 months; server logs for
          up to 12 months; analytics data per the retention settings of our
          analytics provider.
        </p>
      </section>
      <section>
        <h2>6. Your rights</h2>
        <p>
          You have the right to access, correct, delete, restrict or object to the
          processing of your personal data, and to data portability. To exercise
          any right, email{" "}
          <a href={`mailto:privacy@${site.domain}`} className="text-brand underline">
            privacy@{site.domain}
          </a>
          . You may also complain to the Information Commissioner&apos;s Office
          (ico.org.uk).
        </p>
      </section>
      <section>
        <h2>7. Changes</h2>
        <p>
          We may update this policy from time to time. Material changes will be
          highlighted on this page with a revised &quot;last updated&quot; date.
        </p>
      </section>
    </LegalShell>
  );
}
