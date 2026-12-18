import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Which cookies and browser storage adeneats.com uses, why we use them, and how you can control them in your browser.",
};

// DRAFT: accurate as of December 17, 2026. The only measurement script is
// Vercel Speed Insights, which is cookieless and anonymous, so no cookie
// consent banner is assumed to be needed (confirm with counsel). The site
// loads no advertising or social-media scripts. If you ever add Google
// Analytics, a Meta pixel, an embedded video, or similar, update this page
// and add a consent banner first.
export default function CookiesPage() {
  return (
    <LegalPage title="Cookie Policy" updated="December 17, 2026">
      <p>
        This policy covers adeneats.com. It explains the small amount of
        information the site stores in your browser. The {BUSINESS.brand}{" "}
        app is covered by our <Link href="/privacy">Privacy Policy</Link>.
      </p>

      <section>
        <h2>What we use</h2>
        <ul>
          <li>
            <strong>No tracking cookies.</strong> The site does not use
            analytics, advertising, or social-media cookies, and it does not
            load tracking pixels or embedded third-party videos.
          </li>
          <li>
            <strong>Page-speed measurement.</strong> We use Vercel Speed
            Insights to measure how fast pages load. It sets no cookies and
            records anonymous performance data such as page speed and device
            type.
          </li>
          <li>
            <strong>Staff sign-in only.</strong> If an {BUSINESS.brand} staff
            member signs in to the site&apos;s admin area, their browser keeps
            a sign-in session in local storage. Visitors and waitlist members
            never sign in, so nothing is stored for them.
          </li>
          <li>
            <strong>Our hosting provider</strong>, Vercel, may use strictly
            necessary cookies to deliver the site securely and protect it
            from abuse.
          </li>
        </ul>
      </section>

      <section>
        <h2>Do you need to accept cookies?</h2>
        <p>
          No. Because we only use what is strictly necessary to run the site,
          we do not show a cookie banner. If we ever add optional cookies,
          such as analytics, we will update this page and ask for your
          choice first.
        </p>
      </section>

      <section>
        <h2>Controlling cookies</h2>
        <p>
          You can block or delete cookies and local storage in your browser
          settings. The public pages of the site work without them.
        </p>
      </section>

      <section>
        <h2>Questions</h2>
        <p>
          Email{" "}
          <a href={`mailto:${BUSINESS.supportEmail}`}>{BUSINESS.supportEmail}</a>.
        </p>
      </section>
    </LegalPage>
  );
}
