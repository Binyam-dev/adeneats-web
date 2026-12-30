import { readStoreLinks } from "@/lib/stores";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Delete your Aden Eats account",
  description:
    "How to delete your Aden Eats account from the app or by email, and what happens to your data and orders afterward.",
};

const SUPPORT_EMAIL = "support@adeneats.com";

export default function DeleteAccountPage() {
  return (
    <>
      <Nav storeLinks={readStoreLinks()} />
      <main id="main" className="flex-1 py-20">
        <Container className="max-w-[72ch]">
          <h1 className="text-display-lg font-display text-injera">
            Delete your Aden Eats account
          </h1>
          <p className="mt-3 text-sm text-injera-dim">
            Aden Eats is operated by Aden Community Ventures LLC. This page
            explains how to delete your Aden Eats account and the data
            connected to it.
          </p>

          <section className="mt-10 space-y-3">
            <h2 className="text-xl font-display text-injera">
              Option 1: Delete it in the app
            </h2>
            <ol className="list-decimal space-y-2 pl-6 text-injera-dim">
              <li>Open the Aden Eats app and sign in.</li>
              <li>
                Go to Account settings and choose Delete account. Cooks can
                also find it on their profile menu.
              </li>
              <li>
                Confirm it is you (password or your Apple or Google sign-in),
                type DELETE, and confirm.
              </li>
            </ol>
          </section>

          <section className="mt-10 space-y-3">
            <h2 className="text-xl font-display text-injera">
              Option 2: Ask us by email
            </h2>
            <p className="text-injera-dim">
              If you cannot open the app, email{" "}
              <a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>
                {SUPPORT_EMAIL}
              </a>{" "}
              from the email address on your account with the subject
              &ldquo;Delete my account&rdquo;. We may ask you to confirm it is
              you before we act. We respond within 30 days.
            </p>
          </section>

          <section className="mt-10 space-y-3">
            <h2 className="text-xl font-display text-injera">
              What we delete
            </h2>
            <ul className="list-disc space-y-2 pl-6 text-injera-dim">
              <li>Your sign-in account and profile.</li>
              <li>Your profile and dish photos.</li>
              <li>Your favorites, reviews, feedback and food safety reports.</li>
              <li>
                For cooks: your dishes, your kitchen profile details, your
                application and uploaded application documents, and your
                saved payout link to Stripe.
              </li>
              <li>
                From your past orders: your delivery address, location,
                phone number, email and tip message.
              </li>
            </ul>
          </section>

          <section className="mt-10 space-y-3">
            <h2 className="text-xl font-display text-injera">
              What we keep
            </h2>
            <p className="text-injera-dim">
              We keep order, payment, refund, payout and tax records, with
              your name and contact details removed, for as long as tax,
              accounting and legal rules require. We also keep a record,
              with no personal details, that your deletion was completed.
              Stripe keeps its own payment records under its own policy.
            </p>
          </section>

          <section className="mt-10 space-y-3">
            <h2 className="text-xl font-display text-injera">
              When we cannot delete yet
            </h2>
            <p className="text-injera-dim">
              We cannot delete an account while it has an active order, an
              open cancellation request or food safety report, an unfinished
              refund, a pending cook payout, an open payment dispute, or a
              required tax document that is still pending. Once those are
              settled, you can delete the account. If you are stuck, email{" "}
              <a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
          </section>
        </Container>
      </main>
      <Footer />
    </>
  );
}
