import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Container from "@/components/Container";

// Source of truth: aden-eats repo docs/privacy.html. Keep the two in sync.
const LAST_UPDATED = "December 10, 2026";

const DESCRIPTION =
  "How Aden Eats collects, uses, shares, and protects your information, including optional analytics, diagnostics, retention, and account deletion.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: DESCRIPTION,
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    siteName: "Aden Eats",
    locale: "en_US",
    title: "Aden Eats Privacy Policy",
    description: DESCRIPTION,
    url: "/privacy",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Aden Eats — Home-cooked Habesha food, made by your neighbors" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aden Eats Privacy Policy",
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl text-injera">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-injera-dim">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-6">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <Nav appStoreUrl={process.env.APP_STORE_URL} />
      <main className="flex-1 py-20">
        <Container className="max-w-[72ch]">
          <h1 className="text-display-lg font-display text-injera">Privacy Policy</h1>
          <p className="mt-3 text-sm text-injera-dim">Last updated: {LAST_UPDATED}</p>
          <p className="mt-6 leading-relaxed text-injera-dim">
            Aden Eats is operated by Aden Community Ventures LLC. This policy explains the
            information used by the Aden Eats mobile application and the services that support it.
          </p>

          <Section title="Information We Collect">
            <List
              items={[
                "Account and contact information, including name, email address, phone number, user ID, and profile details.",
                "Delivery and pickup information, including physical addresses and precise location when you grant location permission.",
                "Order, cart, favorites, reviews, and marketplace activity.",
                "Cook application, menu, food-safety, connected-account onboarding status, and earnings information.",
                "Photos or videos you choose to upload for profiles, applications, or dishes.",
                "Payment and payout information processed by Stripe. Aden Eats does not store full card or bank-account numbers.",
                "Device and push-notification identifiers used to deliver order and account updates.",
                "Optional product-interaction events, such as screens viewed and completed app flows, only if you turn on product analytics.",
                "Sanitized error, crash, and slow-operation reports used to keep the service working.",
              ]}
            />
          </Section>

          <Section title="How We Use Information">
            <List
              items={[
                "Provide accounts, marketplace browsing, ordering, fulfillment, refunds, cook onboarding, and payouts.",
                "Calculate service availability and delivery distance.",
                "Prevent fraud, enforce marketplace and food-safety requirements, and protect users.",
                "Send transactional email and push notifications.",
                "Provide support, diagnose failures, measure reliability, and improve Aden Eats.",
              ]}
            />
          </Section>

          <Section title="Analytics and Diagnostics">
            <p>
              Product analytics are optional and disabled by default. You can turn them on or off at
              any time under Account settings → Analytics privacy. Analytics events do not contain
              your name, email, address, precise location, payment details, messages, dish notes, or
              advertising identifiers. Raw analytics events are deleted automatically once they are
              90 days old.
            </p>
            <p>
              If the signed-in app hits an unexpected display error, or a measured operation exceeds
              its performance budget, Aden Eats may send a sanitized diagnostic report so we can
              restore reliability. A report contains an approved operation or component name, its
              duration where applicable, the app version, the platform, and a support reference. The
              app removes common email addresses, credentials, identifiers, and long numeric values
              before sending. Diagnostic reports are rate limited and deleted automatically once they
              are 30 days old.
            </p>
          </Section>

          <Section title="Sharing and Service Providers">
            <p>
              We use service providers as needed to operate Aden Eats, including Supabase for
              authentication and data hosting, Stripe for payments and connected-account payouts, Expo
              for application updates and push notifications, Google Maps services for address and
              location features, and Resend for transactional email. These providers process
              information under their own terms and privacy policies. We may also disclose information
              when required by law or to protect users and the service. We do not sell personal
              information, and we do not use it for advertising or cross-app tracking.
            </p>
          </Section>

          <Section title="Visibility and Cook Privacy">
            <p>
              Marketplace profiles and dish listings are visible to customers. Cook contact details
              and private application information are not displayed publicly. A pickup address is
              disclosed only when required to fulfill a confirmed pickup order.
            </p>
          </Section>

          <Section title="Retention, Security, and Your Choices">
            <p>
              We retain information for as long as needed to provide the service, meet applicable
              recordkeeping obligations, resolve disputes, and prevent abuse. We use access controls
              and encryption supported by our service providers, but no system can guarantee absolute
              security.
            </p>
            <p>
              You can control location, photo, camera, and notification permissions in your device
              settings. You can edit available profile information in the app. To delete your
              account, use the in-app account deletion control (Profile → Account settings → Delete
              account) or contact support to request deletion. Some transaction records may be
              retained where required.
            </p>
          </Section>

          <Section title="Food Marketplace Disclaimer">
            <p>
              Aden Eats is a technology marketplace connecting customers with independent home cooks.
              We are not a food producer or restaurant. Meals are prepared by independent cooks in
              licensed commercial kitchens.
            </p>
          </Section>

          <Section title="Children">
            <p>
              Aden Eats is not directed to children under 13. If you believe a child provided
              personal information, contact us so we can investigate and remove it where appropriate.
            </p>
          </Section>

          <Section title="Changes">
            <p>
              We may update this policy as Aden Eats changes. The current version and effective date
              will remain available on this page.
            </p>
          </Section>

          <Section title="Contact Us">
            <p>
              Email{" "}
              <a href="mailto:support@adeneats.com" className="font-semibold text-berbere-text underline underline-offset-4">
                support@adeneats.com
              </a>
              . For help or account deletion, see{" "}
              <Link href="/support" className="font-semibold text-berbere-text underline underline-offset-4">
                Help &amp; Support
              </Link>
              .
            </p>
          </Section>
        </Container>
      </main>
      <Footer />
    </>
  );
}
