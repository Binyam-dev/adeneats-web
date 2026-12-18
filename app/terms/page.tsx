import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms of service for using Aden Eats: who can use it, orders and fees, food safety, cooks, acceptable use, and how disputes are handled.",
};

// DRAFT: have a lawyer review before launch. Fees and refund rules below
// match the app code as of December 16, 2026 (lib/feeRules.ts,
// lib/pricing.ts, cancel_customer_order). Update this page when they change.
export default function TermsPage() {
  const support = (
    <a href={`mailto:${BUSINESS.supportEmail}`}>{BUSINESS.supportEmail}</a>
  );

  return (
    <LegalPage title="Terms of Service" updated="December 16, 2026">
      <p>
        These terms govern your use of adeneats.com and the {BUSINESS.brand}{" "}
        mobile app (together, the &quot;Service&quot;), operated by{" "}
        {BUSINESS.legalName} (&quot;Aden,&quot; &quot;we,&quot; &quot;us&quot;),{" "}
        {BUSINESS.entity}. By joining the waitlist, creating an account,
        ordering, or applying to cook, you agree to these terms and to our{" "}
        <Link href="/privacy">Privacy Policy</Link> and{" "}
        <Link href="/refunds">Refund and Cancellation Policy</Link>.
      </p>

      <section>
        <h2>What Aden Eats is</h2>
        <p>
          {BUSINESS.brand} is a marketplace that connects customers with
          independent cooks who sell Ethiopian and Eritrean food. Cooks
          prepare food in licensed kitchens. Customers order and pay in the
          app, and pick up their order or have the cook deliver it. Aden runs
          the app and processes payments. Aden does not cook, store, or
          inspect the food.
        </p>
      </section>

      <section>
        <h2>Who can use Aden Eats</h2>
        <ul>
          <li>You must be 18 or older and able to enter a binding contract.</li>
          <li>Give accurate information and keep it up to date.</li>
          <li>
            Keep your sign-in details private. You are responsible for
            activity on your account. Tell us at {support} if you think
            someone else used it.
          </li>
        </ul>
      </section>

      <section>
        <h2>Orders, prices, and fees</h2>
        <ul>
          <li>
            Cooks set their own menus and prices. The app shows the food
            price, any fees, and the total before you pay.
          </li>
          <li>
            We charge customers a service fee, currently 5% of the food
            subtotal. Delivery orders have a delivery fee, currently $4.00.
            Pickup orders have no delivery fee.
          </li>
          <li>Tips are optional and go in full to the cook.</li>
          <li>
            An order is placed when your payment goes through. A cook can
            still decline an order; if that happens, you get a full refund.
          </li>
          <li>
            Pickup and delivery times are estimates set by the cook and are
            not guaranteed.
          </li>
          <li>
            Cancellations and refunds follow our{" "}
            <Link href="/refunds">Refund and Cancellation Policy</Link>.
          </li>
        </ul>
      </section>

      <section>
        <h2>Food safety and allergens</h2>
        <ul>
          <li>
            Each cook is an independent business and is responsible for
            preparing, packaging, labeling, and handing over or delivering
            food safely and lawfully.
          </li>
          <li>
            Before approving a cook, we review documents such as their kitchen
            license and food handler certificate. We do not inspect kitchens
            and cannot guarantee the safety or quality of any order.
          </li>
          <li>
            Cooks list the major allergens in each dish. Food may still come
            into contact with other allergens in a shared kitchen. If you have
            a serious allergy, read each dish&apos;s allergen details
            carefully, and do not order if you are unsure.
          </li>
          <li>
            If you think food made you or someone else sick, get medical help
            first, then report it in the app or email {support}.
          </li>
        </ul>
      </section>

      <section>
        <h2>Cooks</h2>
        <ul>
          <li>
            Cooks are independent businesses, not employees, agents, or
            partners of Aden.
          </li>
          <li>
            Cooks must prepare food in a licensed kitchen, hold a current food
            handler certificate, follow all food safety and labeling laws,
            and keep their licenses and documents current.
          </li>
          <li>
            Aden keeps a commission, currently 15% of the cook&apos;s food
            sales. Cooks keep the rest of their menu prices and 100% of tips.
            Payouts are made through Stripe, under Stripe&apos;s terms.
          </li>
          <li>
            Cooks are responsible for their own taxes, insurance, and, if they
            deliver, safe transport of food.
          </li>
          <li>The cook agreement shown in the app also applies to cooks.</li>
        </ul>
      </section>

      <section>
        <h2>Reviews and content you share</h2>
        <p>
          Reviews must be honest and based on a real order. You keep
          ownership of the reviews, photos, and other content you share, and
          you give Aden a non-exclusive, royalty-free license to display and
          use that content to run and promote the Service. We may remove
          content that breaks these terms or the law.
        </p>
      </section>

      <section>
        <h2>Acceptable use</h2>
        <ul>
          <li>Don&apos;t post fake reviews, pay for reviews, or review your own food.</li>
          <li>Don&apos;t misuse the Service: no scraping, no interfering with it, and no impersonating anyone.</li>
          <li>Don&apos;t use the Service for anything unlawful or that puts someone&apos;s safety at risk.</li>
          <li>Don&apos;t harass cooks, customers, or our team.</li>
        </ul>
        <p>
          We may suspend or close an account that breaks these terms. You can
          stop using the Service and delete your account at any time.
        </p>
      </section>

      <section>
        <h2>Intellectual property</h2>
        <p>
          The {BUSINESS.brand} name, logo, tibeb pattern design, and the
          Service&apos;s content belong to {BUSINESS.legalName}. You may not
          use them without our permission.
        </p>
      </section>

      <section>
        <h2>Disclaimers and limits on liability</h2>
        <p>
          The Service is provided &quot;as is&quot; and &quot;as
          available.&quot; To the fullest extent the law allows, Aden is not
          liable for indirect, incidental, special, or consequential damages,
          and Aden&apos;s total liability for any claim about the Service is
          limited to the greater of the amount you paid through the Service
          in the 6 months before the claim or $100. Nothing in these terms
          limits liability that the law does not allow us to limit.
        </p>
      </section>

      <section>
        <h2>Governing law and disputes</h2>
        <p>
          These terms are governed by the laws of the State of Maryland,
          without regard to conflict-of-law rules. Before filing a claim,
          please email {support} so we can try to resolve it. Any dispute
          that we cannot resolve will be decided in the state or federal
          courts located in Maryland, unless the law of the place you live
          gives you a different right.
        </p>
      </section>

      <section>
        <h2>Changes to these terms</h2>
        <p>
          We may update these terms as the Service changes. We will post the
          new version here and update the date at the top. If a change is
          significant, we will tell you in the app or by email before it
          takes effect. If you keep using the Service after that, the new
          terms apply.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          {BUSINESS.legalName}
          <br />
          Email: {support}
        </p>
      </section>
    </LegalPage>
  );
}
