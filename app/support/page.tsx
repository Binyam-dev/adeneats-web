import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Container from "@/components/Container";

const SUPPORT_EMAIL = "support@adeneats.com";

const DESCRIPTION =
  "Get help with Aden Eats orders, payments, your account, or cooking on Aden Eats. Contact our support team by email.";

export const metadata: Metadata = {
  title: "Help & Support",
  description: DESCRIPTION,
  alternates: { canonical: "/support" },
  // Setting openGraph/twitter here replaces the root layout's objects
  // (including the file-based share image), so repeat those fields.
  openGraph: {
    type: "website",
    siteName: "Aden Eats",
    locale: "en_US",
    title: "Aden Eats Help & Support",
    description: DESCRIPTION,
    url: "/support",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Aden Eats — Home-cooked Habesha food, made by your neighbors" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aden Eats Help & Support",
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Aden Eats",
  legalName: "Aden Community Ventures LLC",
  url: "https://adeneats.com",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: SUPPORT_EMAIL,
    areaServed: ["US-DC", "US-MD", "US-VA"],
    availableLanguage: "English",
  },
};

const topics: Array<{ heading: string; body: string }> = [
  {
    heading: "A problem with an order",
    body: "Email us with your order date, the cook's name, and what went wrong. Include a photo if something arrived damaged or incorrect.",
  },
  {
    heading: "Payments and refunds",
    body: "Payments are processed securely by Stripe. Aden Eats never stores your full card number. For a charge you don't recognise or a refund question, email us with the order date and amount.",
  },
  {
    heading: "Deleting your account",
    body: "In the app, go to Profile, then Account settings, then Delete account. Cooks can also use the Delete account link in the cook Profile menu. If you can't sign in, email us from the address on your account.",
  },
  {
    heading: "Cooking on Aden Eats",
    body: "Questions about applying, food safety training, your menu, or payouts? Email us and mention that you're a cook.",
  },
];

export default function SupportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <Nav appStoreUrl={process.env.APP_STORE_URL} />
      <main className="flex-1 py-20">
        <Container className="max-w-[72ch]">
          <h1 className="text-display-lg font-display text-injera">
            Help &amp; Support
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-injera-dim">
            Need help with Aden Eats? Email us and a member of our team will
            get back to you.
          </p>

          <div className="mt-10 rounded-[var(--radius-card)] border border-gold/20 bg-teff-panel p-8">
            <h2 className="font-display text-2xl text-injera">Contact us</h2>
            <p className="mt-3 text-injera-dim">
              Email{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="font-semibold text-berbere-text underline underline-offset-4"
              >
                {SUPPORT_EMAIL}
              </a>
            </p>
          </div>

          <div className="mt-12 space-y-10">
            {topics.map(({ heading, body }) => (
              <section key={heading}>
                <h2 className="font-display text-2xl text-injera">{heading}</h2>
                <p className="mt-3 leading-relaxed text-injera-dim">{body}</p>
              </section>
            ))}
          </div>

          <p className="mt-16 text-sm text-injera-dim">
            Aden Eats is operated by Aden Community Ventures LLC.
          </p>
        </Container>
      </main>
      <Footer />
    </>
  );
}
