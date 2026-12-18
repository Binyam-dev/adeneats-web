import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Refund and Cancellation Policy",
  description: "How cancellations and refunds work for Aden Eats orders: what happens before and after a cook accepts, automatic full refunds, and how refunds are paid.",
};

// DRAFT: matches the app code as of December 16, 2026
// (cancel_customer_order, order cancellation requests, refund-payment).
// If the refund rules in the app change, update this page the same day.
export default function RefundsPage() {
  const support = (
    <a href={`mailto:${BUSINESS.supportEmail}`}>{BUSINESS.supportEmail}</a>
  );

  return (
    <LegalPage title="Refund and Cancellation Policy" updated="December 16, 2026">
      <p>
        This policy explains when you can cancel an {BUSINESS.brand} order and
        how refunds work. It is part of our{" "}
        <Link href="/terms">Terms of Service</Link>.
      </p>

      <section>
        <h2>Before the cook accepts your order</h2>
        <p>
          You can cancel from the order page in the app until the cook
          accepts the order. You get a full refund, including fees and tip,
          to your original payment method.
        </p>
      </section>

      <section>
        <h2>After the cook accepts your order</h2>
        <p>
          The cook may already be shopping or cooking, so the app no longer
          cancels the order on its own. You can send a cancellation request
          from the Help Center in the app. Our support team reviews each request and
          decides on a full refund, a partial refund, or no refund, based on
          things like how far along the order is and the reason for the
          request. We tell you the decision in the app.
        </p>
      </section>

      <section>
        <h2>Automatic full refunds</h2>
        <p>You get a full refund without asking if:</p>
        <ul>
          <li>the cook declines your order, or</li>
          <li>no cook accepts your order in time.</li>
        </ul>
      </section>

      <section>
        <h2>Problems with your order</h2>
        <p>
          If an order is missing items, is wrong, or you have a food safety
          concern, report it in the app or email {support} as soon as you
          can. If you think food made someone sick, get medical help first.
          We review every report and may issue a full or partial refund.
        </p>
      </section>

      <section>
        <h2>How refunds are paid</h2>
        <p>
          Refunds go back to the card or payment method you used, through our
          payment processor, Stripe. Once we send a refund, your bank or card
          issuer usually shows it within 5 to 10 business days.
        </p>
      </section>

      <section>
        <h2>Questions</h2>
        <p>
          Email {support} with your order number and we&apos;ll help.
        </p>
      </section>
    </LegalPage>
  );
}
