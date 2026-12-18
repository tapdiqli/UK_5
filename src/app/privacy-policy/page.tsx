import type { Metadata } from "next";
import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { LegalShell } from "@/components/layout/LegalShell";
import { site } from "@/lib/data";
import { CLICK_ID_TRACKING } from "@/lib/features";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your personal data, and your rights under UK GDPR.`,
};

const { controller } = site;

/** Makes a missing legal detail obvious in previews. */
function Missing({ label }: { label: string }) {
  return <mark>[TO BE COMPLETED: {label}]</mark>;
}

function PrivacyEmail() {
  if (!controller.privacyEmail) return <Missing label="privacy email" />;
  return (
    <a href={`mailto:${controller.privacyEmail}`} className="text-brand underline">
      {controller.privacyEmail}
    </a>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <LegalShell title="Privacy Policy" lastUpdated={site.privacyLastUpdated}>
      <section>
        <h2>1. Who we are (data controller)</h2>
        <p>
          {site.name} ({site.domain}) is a comparison and information website for
          UK online casinos. The data controller responsible for your personal
          data (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is:
        </p>
        <ul>
          <li>
            <strong>Name:</strong>{" "}
            {controller.legalName || <Missing label="legal name" />}
          </li>
          <li>
            <strong>Business address:</strong>{" "}
            {controller.address || <Missing label="business address" />}
          </li>
          {controller.registrationNumber && (
            <li>
              <strong>Registration number:</strong> {controller.registrationNumber}
            </li>
          )}
          <li>
            <strong>Privacy contact:</strong> <PrivacyEmail />
          </li>
        </ul>
        <p>
          This policy explains how we handle personal data under the UK General
          Data Protection Regulation (UK GDPR), the Data Protection Act 2018 and
          the Privacy and Electronic Communications Regulations (PECR). Because we
          are based in France, the EU General Data Protection Regulation (EU GDPR)
          also applies to our processing.
        </p>
      </section>
      <section>
        <h2>2. Data we collect, why, and our legal basis</h2>
        <ul>
          <li>
            <strong>Technical data:</strong> your IP address, browser type, the page
            requested and the time of the request, processed by our hosting
            provider to deliver and secure the website. Legal basis: our legitimate
            interests in running a working, secure website.
          </li>
          <li>
            <strong>Contact data:</strong> your email address and the contents of
            your message if you email us, used to reply to you. Legal basis: our
            legitimate interests in answering enquiries.
          </li>
          {CLICK_ID_TRACKING && (
            <li>
              <strong>Advertising click IDs:</strong> if you arrive from an advert, the
              page address may contain an identifier added by the advertising platform
              (gclid, gbraid or wbraid from Google; msclkid from Microsoft). We store
              it and pass it to a casino whose link you follow only if you accept this
              in Cookie Settings. Legal basis: your consent.
            </li>
          )}
        </ul>
        <p>
          We may also process data where needed to comply with a legal obligation.
          You do not have to give us any of this data
          {CLICK_ID_TRACKING &&
            ", and you can use the website without accepting click IDs"}
          . We do not collect payment
          information, gambling account details or special category data, we do not
          sell personal data, and we do not make automated decisions about you. This
          website is not intended for anyone under 18 and we do not knowingly
          collect their data.
        </p>
      </section>
      <section>
        <h2>3. Analytics</h2>
        <p>
          We do not use Google Analytics or any other analytics service, and we do
          not set analytics cookies. We therefore hold no analytics data and there is
          no analytics retention period. If we introduce analytics, we will first
          update this policy with the provider, the data collected and how long it is
          kept, and we will not activate it without your consent.
        </p>
      </section>
      <section>
        <h2>4. Cookies and similar storage</h2>
        <p>
          We do not set cookies. We use your browser&apos;s own storage for the
          following:
        </p>
        <ul>
          <li>
            <strong>bccuk_age_verified</strong> (essential): remembers that you
            confirmed you are 18 or over. Kept until you clear your browser data.
          </li>
          {CLICK_ID_TRACKING && (
            <li>
              <strong>bccuk_consent_v2</strong> (essential): remembers your Cookie
              Settings choice and when you made it. We ask again after six months.
            </li>
          )}
          {CLICK_ID_TRACKING && (
            <li>
              <strong>bccuk_gclid</strong> (optional, consent only): the advertising
              click ID described in section 2. Deleted when you close the browser tab
              or withdraw consent.
            </li>
          )}
        </ul>
      </section>
      <section id="withdraw-consent">
        <h2>5. Withdrawing your consent</h2>
        {CLICK_ID_TRACKING ? (
          <>
            <p>
              You can withdraw consent at any time, as easily as you gave it. Open{" "}
              <CookieSettingsButton className="cursor-pointer font-semibold text-brand underline" />{" "}
              here or from the footer of any page and choose &quot;Reject&quot;. We then
              delete the stored click ID from your browser and stop adding it to casino
              links. You can also clear this website&apos;s data in your browser
              settings, or email <PrivacyEmail />.
            </p>
            <p>
              Withdrawing consent does not affect processing that took place before you
              withdrew it. If a click ID was already passed to a casino, contact that
              operator about the data it holds. If we ever use analytics, you will be
              able to withdraw that consent in the same way.
            </p>
          </>
        ) : (
          <>
            <p>
              We do not currently use analytics, advertising or any other optional
              storage, so there is nothing on this website that relies on your
              consent. If that changes, we will ask for your consent first and add a
              Cookie Settings control to every page, so that you can withdraw it at
              any time, as easily as you gave it.
            </p>
            <p>
              You can delete the essential entry listed in section 4 at any time by
              clearing this website&apos;s data in your browser settings. For any
              question about consent, email <PrivacyEmail />.
            </p>
          </>
        )}
      </section>
      <section>
        <h2>6. Affiliate links</h2>
        <p>
          When you follow a link to a casino, its website may set its own cookies and
          record that you came from us so that commission can be attributed. The
          operator is a separate data controller and its own privacy policy applies.{" "}
          {CLICK_ID_TRACKING &&
            "Partner reports to us may include the click ID if you consented to it. "}
          We do not receive your name, account details or betting activity.
        </p>
      </section>
      <section>
        <h2>7. Who we share data with</h2>
        <ul>
          <li>
            <strong>Vercel Inc.</strong> (United States), which hosts this website
            and processes technical data on our behalf.
          </li>
          <li>
            <strong>Our email provider</strong>, which processes messages you send us.
          </li>
          {CLICK_ID_TRACKING && (
            <li>
              <strong>Casino operators</strong> whose links you follow, which receive
              the click ID only if you consented.
            </li>
          )}
          <li>
            <strong>Authorities or professional advisers</strong>, where the law
            requires it or to establish or defend legal claims.
          </li>
        </ul>
      </section>
      <section>
        <h2>8. International data transfers</h2>
        <p>
          We are based in France, so data you send us from the United Kingdom is
          handled in France. The UK&apos;s adequacy regulations recognise countries in
          the European Economic Area as providing adequate protection.
        </p>
        <p>
          Some of our recipients process personal data outside the UK and the EEA. In
          particular, technical data is processed by Vercel Inc. in the United
          States and in other countries where it or its sub-processors operate. These
          transfers are protected by:
        </p>
        <ul>
          <li>
            the EU-U.S. Data Privacy Framework and its UK Extension, under which
            Vercel is certified; and
          </li>
          <li>
            the European Commission&apos;s Standard Contractual Clauses together with
            the UK International Data Transfer Addendum, which form part of{" "}
            <a
              href="https://vercel.com/legal/dpa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand underline"
            >
              Vercel&apos;s Data Processing Addendum
            </a>
            .
          </li>
        </ul>
        <p>
          If another provider processes your data outside the UK and the EEA, we
          rely on an adequacy decision or on equivalent contractual safeguards. Email{" "}
          <PrivacyEmail /> for more information or a copy of the safeguards.
        </p>
      </section>
      <section>
        <h2>9. How long we keep data</h2>
        <ul>
          <li>
            <strong>Server logs available to us:</strong> up to 30 days. Vercel may
            keep service data for longer as described in its own privacy notice.
          </li>
          <li>
            <strong>Emails:</strong> up to 24 months after our last contact with you.
          </li>
          {CLICK_ID_TRACKING && (
            <li>
              <strong>Advertising click IDs:</strong> in your browser until the tab is
              closed or consent is withdrawn.
            </li>
          )}
          <li>
            <strong>Analytics data:</strong> none is collected.
          </li>
        </ul>
      </section>
      <section>
        <h2>10. Your rights</h2>
        <p>
          You have the right to access, correct, delete or restrict the use of your
          personal data, to object to processing based on legitimate interests, to
          data portability, and to withdraw consent at any time. To use any of these
          rights, email <PrivacyEmail />. We normally respond within one month, free
          of charge.
        </p>
        <p>
          If you are unhappy with how we handle your data, please email us and we
          will acknowledge your complaint within 30 days. You can also complain to
          the UK data protection regulator, the Information Commissioner&apos;s
          Office, at{" "}
          <a
            href="https://ico.org.uk/make-a-complaint/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand underline"
          >
            ico.org.uk/make-a-complaint
          </a>
          , or to the French data protection authority, the CNIL, at{" "}
          <a
            href="https://www.cnil.fr/en"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand underline"
          >
            cnil.fr
          </a>
          .
        </p>
      </section>
      <section>
        <h2>11. Changes</h2>
        <p>
          We may update this policy from time to time. Changes are published on this
          page with a revised &quot;last updated&quot; date, and we will ask for
          consent again where a change requires it.
        </p>
      </section>
    </LegalShell>
  );
}
