import type { Metadata } from "next";
import { LegalShell } from "@/components/layout/LegalShell";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `The terms of use for ${site.domain}, including eligibility, content accuracy and affiliate disclosure.`,
};

export default function TermsPage() {
  return (
    <LegalShell title="Terms & Conditions">
      <section>
        <h2>1. About this website</h2>
        <p>
          {site.domain} (&quot;the Website&quot;) is an independent comparison and
          information service covering online casinos licensed by the UK Gambling
          Commission. By using the Website you agree to these terms. If you do not
          agree, please do not use the Website.
        </p>
      </section>
      <section>
        <h2>2. Eligibility — 18+ only</h2>
        <p>
          The Website is intended exclusively for persons aged 18 or over who are
          located in the United Kingdom. Underage gambling is illegal. If you are
          under 18, you must leave the Website. We display responsible gambling
          information throughout the site and encourage all visitors to use the
          tools described on our Responsible Gaming page.
        </p>
      </section>
      <section>
        <h2>3. We are not a gambling operator</h2>
        <p>
          We do not offer gambling services, accept wagers, hold player funds or
          process gambling transactions. All gambling takes place on third-party
          websites operated by companies licensed by the UK Gambling Commission.
          Your relationship with any casino is governed solely by that
          operator&apos;s own terms and conditions.
        </p>
      </section>
      <section>
        <h2>4. Affiliate disclosure</h2>
        <p>
          We may receive a commission from operators when you visit their websites
          via links on the Website and register or deposit. This does not affect
          the price you pay or the offers available to you. Commercial
          relationships do not influence our ratings, which follow our published
          review methodology.
        </p>
      </section>
      <section>
        <h2>5. Accuracy of information</h2>
        <p>
          We verify offers and casino details regularly, but bonuses, terms and
          availability change frequently and without notice. Information on the
          Website is provided in good faith for general guidance only. Always
          confirm the current terms on the operator&apos;s website before
          registering or depositing. To the fullest extent permitted by law, we
          accept no liability for losses arising from reliance on information
          published on the Website.
        </p>
      </section>
      <section>
        <h2>6. Intellectual property</h2>
        <p>
          Content on the Website, including text, design and graphics, belongs to
          us or our licensors and may not be reproduced without permission.
          Third-party trade marks remain the property of their respective owners
          and are used for identification only.
        </p>
      </section>
      <section>
        <h2>7. Governing law</h2>
        <p>
          These terms are governed by the laws of England and Wales, and the courts
          of England and Wales have exclusive jurisdiction over any dispute arising
          from them.
        </p>
      </section>
    </LegalShell>
  );
}
