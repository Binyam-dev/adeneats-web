import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Get help with your Aden Eats account, sign-in, orders, payments, refunds, cook application, privacy choices, or account deletion.",
};

export default function SupportPage() {
  const supportEmail = BUSINESS.supportEmail;
  const supportLink = (
    <a
      className="underline underline-offset-2"
      href={`mailto:${supportEmail}?subject=Aden%20Eats%20support`}
    >
      {supportEmail}
    </a>
  );

  return (
    <>
      <Nav appStoreUrl={process.env.APP_STORE_URL} />
      <main id="main" className="flex-1 py-20">
        <Container className="max-w-[72ch]">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
            Aden Eats help
          </p>
          <h1 className="mt-3 text-display-lg font-display text-injera">
            How can we help?
          </h1>
          <p className="mt-4 max-w-[62ch] text-injera-dim">
            Email {supportLink} from the address on your Aden Eats account.
            For order help, include your order number and a short description
            of what happened. Never email a password, full card number, bank
            account number, Social Security number, or identity document.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <section className="rounded-3xl border border-border bg-teff-panel p-6">
              <h2 className="text-xl font-display text-injera">Account and sign-in</h2>
              <p className="mt-3 text-sm leading-relaxed text-injera-dim">
                Get help with email, Apple or Google sign-in, password
                recovery, profile details, notification choices, and account
                access.
              </p>
            </section>

            <section className="rounded-3xl border border-border bg-teff-panel p-6">
              <h2 className="text-xl font-display text-injera">Orders and payments</h2>
              <p className="mt-3 text-sm leading-relaxed text-injera-dim">
                Include your order number when asking about checkout,
                acceptance, pickup or delivery, cancellation, refunds, or a
                charge you do not recognize.
              </p>
              <Link
                className="mt-4 inline-flex text-sm font-semibold text-teal-text underline underline-offset-2"
                href="/refunds"
              >
                Read the refund and cancellation policy
              </Link>
            </section>

            <section className="rounded-3xl border border-border bg-teff-panel p-6">
              <h2 className="text-xl font-display text-injera">Cook support</h2>
              <p className="mt-3 text-sm leading-relaxed text-injera-dim">
                Ask about a cook application, documents, menu setup, an order,
                Stripe onboarding, payout status, or an account hold. Do not
                email identity or banking documents; support will direct you
                to the secure in-app step when needed.
              </p>
            </section>

            <section className="rounded-3xl border border-border bg-teff-panel p-6">
              <h2 className="text-xl font-display text-injera">Privacy and deletion</h2>
              <p className="mt-3 text-sm leading-relaxed text-injera-dim">
                Review your privacy choices or learn how to delete an account
                from the app or by verified email.
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-teal-text">
                <Link className="underline underline-offset-2" href="/privacy">
                  Privacy policy
                </Link>
                <Link className="underline underline-offset-2" href="/delete-account">
                  Delete an account
                </Link>
              </div>
            </section>
          </div>

          <section className="mt-12 rounded-3xl border border-gold/30 bg-gold/10 p-6">
            <h2 className="text-xl font-display text-injera">Food safety or urgent order issue</h2>
            <p className="mt-3 text-sm leading-relaxed text-injera-dim">
              Use the order&apos;s Help option in the app and email {supportLink}.
              If someone may be seriously ill or in immediate danger, contact
              emergency services or a medical professional first; Aden Eats
              support is not an emergency service.
            </p>
          </section>

          <section className="mt-12">
            <h2 className="text-xl font-display text-injera">Contact</h2>
            <p className="mt-3 text-injera-dim">
              {BUSINESS.brand} is operated by {BUSINESS.legalName},{" "}
              {BUSINESS.entity}. Support is available by email at {supportLink}.
            </p>
          </section>
        </Container>
      </main>
      <Footer />
    </>
  );
}
