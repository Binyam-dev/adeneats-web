import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { BUSINESS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Aden Eats collects, uses, shares, and protects your information, and the choices and rights you have over your data.",
};

// DRAFT: written from what the website and app code actually do as of
// December 16, 2026. Have a lawyer review it before launch, and update it
// whenever the data the app collects or the services it uses change.
export default function PrivacyPage() {
  const support = (
    <a href={`mailto:${BUSINESS.supportEmail}`}>{BUSINESS.supportEmail}</a>
  );

  return (
    <LegalPage title="Privacy Policy" updated="December 17, 2026">
      <p>
        {BUSINESS.brand} is operated by {BUSINESS.legalName} (&quot;Aden,&quot;
        &quot;we,&quot; &quot;us&quot;), {BUSINESS.entity}. This policy
        explains what information we collect through adeneats.com (the
        &quot;site&quot;) and the {BUSINESS.brand} mobile app for iOS and
        Android (the &quot;app&quot;), how we use and share it, and the
        choices you have. Questions go to {support}.
      </p>

      <section>
        <h2>Information we collect</h2>

        <h3>On adeneats.com</h3>
        <ul>
          <li>
            <strong>Waitlist:</strong> your email address, city, and state or
            region. If you join the cook waitlist, also your name and, if you
            choose, your cuisine specialty.
          </li>
          <li>
            <strong>Messages:</strong> what you send when you email us.
          </li>
          <li>
            <strong>Technical data:</strong> our hosting provider processes
            information such as IP address and browser type to deliver the
            site and protect it from abuse. We also use Vercel Speed Insights
            to measure page-load performance, such as page speed and device
            type. It sets no cookies and does not build a profile of you. The
            site does not use advertising cookies or tracking pixels. See
            our{" "}
            <Link href="/cookies">Cookie Policy</Link>.
          </li>
        </ul>

        <h3>In the app, for everyone</h3>
        <ul>
          <li>
            <strong>Account:</strong> email address and password, or your
            Apple or Google sign-in. Profile details you add, such as name,
            city, phone number, and profile photo.
          </li>
          <li>
            <strong>Orders:</strong> the dishes you order, pickup or delivery
            choice, delivery address and map location, the phone number and
            notes for the order, tips, and order history. If you check out as
            a guest, the email and phone number you give for that order.
          </li>
          <li>
            <strong>Location:</strong> your precise location, only if you
            allow it, to check delivery areas and distance.
          </li>
          <li>
            <strong>Content you share:</strong> reviews and review photos,
            favorites, feedback, cancellation requests, and food safety
            reports.
          </li>
          <li>
            <strong>Notifications:</strong> a push notification token for
            your device, and your notification and marketing email choices.
          </li>
          <li>
            <strong>Usage and diagnostics:</strong> if you turn on product
            analytics in the app, which screens you open and whether key
            steps are completed. This is off unless you turn it on. We also
            receive error reports when the app fails.
          </li>
          <li>
            <strong>Payments:</strong> card payments are processed by
            Stripe. We do not see or store your full card number.
          </li>
        </ul>

        <h3>In the app, for cooks</h3>
        <ul>
          <li>
            <strong>Profile:</strong> name, phone number, city, neighborhood,
            origin city, languages, bio, kitchen details, photos, menu, and
            prices.
          </li>
          <li>
            <strong>Application documents:</strong> a government ID photo and
            the documents we ask for to approve a cook, such as a kitchen
            license, food handler certificate, address verification,
            background check, and proof of insurance. These are stored
            privately and are never shown to customers.
          </li>
          <li>
            <strong>Delivery starting point:</strong> the location you set,
            which can be your current location if you choose.
          </li>
          <li>
            <strong>Payouts and taxes:</strong> Stripe collects your identity,
            tax, and bank details directly when you set up payouts. We receive
            your payout status and the tax form records needed for payouts.
            We do not store your Social Security number or bank account
            number.
          </li>
        </ul>
      </section>

      <section>
        <h2>How we use information</h2>
        <ul>
          <li>To run your account, show the marketplace, and process orders, pickups, deliveries, cancellations, and refunds.</li>
          <li>To review cook applications and keep marketplace and food safety rules in place.</li>
          <li>To pay cooks and keep the tax and accounting records the law requires.</li>
          <li>To send order updates, account messages, and support replies.</li>
          <li>To send launch news and offers, only if you joined the waitlist or opted in. You can stop them at any time.</li>
          <li>To prevent fraud and abuse, keep the service secure, and fix problems.</li>
        </ul>
      </section>

      <section>
        <h2>How we share information</h2>
        <ul>
          <li>
            <strong>Between customers and cooks:</strong> a cook receives the
            details they need to prepare and hand over or deliver your order.
            Customers see a cook&apos;s public profile, menu, and reviews.
            Your reviews are visible to other users.
          </li>
          <li>
            <strong>Service providers</strong> who run parts of the service
            for us: Supabase (accounts, database, and file storage), Stripe
            (payments, refunds, and cook payouts; Stripe also receives order
            details such as the delivery address and phone number to process
            and protect the payment), Expo (app updates and push
            notifications), Google (address search, maps, Google sign-in,
            and Android notifications), Apple (Sign in with Apple and iPhone
            notifications), Resend (email), and Vercel (website hosting).
          </li>
          <li>
            <strong>When the law requires it</strong>, or to protect the
            safety of users or the public, including in a food safety
            investigation.
          </li>
          <li>
            <strong>If the business changes hands</strong>, as part of a
            merger, sale, or similar transfer, under this policy.
          </li>
        </ul>
        <p>
          We do not sell your personal information, and we do not share it
          for targeted advertising. The site and app do not use third-party
          advertising trackers.
        </p>
      </section>

      <section>
        <h2>How long we keep information</h2>
        <ul>
          <li>Account information: until you delete your account.</li>
          <li>
            Order, payment, refund, payout, and tax records: as long as tax
            and accounting rules require, with your name and contact details
            removed after you delete your account. See{" "}
            <Link href="/delete-account">Delete your account</Link>.
          </li>
          <li>Product analytics events: deleted after 90 days.</li>
          <li>App error reports: deleted after 30 days.</li>
          <li>
            Cook application documents: until the cook account is deleted, or
            sooner if you ask us.
          </li>
          <li>Waitlist entries: until we launch in your area or you ask us to remove you.</li>
        </ul>
      </section>

      <section>
        <h2>Your choices and rights</h2>
        <ul>
          <li>Edit your profile in the app at any time.</li>
          <li>Export a copy of your account data from the app&apos;s account settings.</li>
          <li>
            Delete your account in the app, or follow the steps on{" "}
            <Link href="/delete-account">Delete your account</Link>.
          </li>
          <li>Turn location, photo, camera, and notification access on or off in your device settings.</li>
          <li>Turn product analytics and promotional notifications on or off in the app.</li>
          <li>
            Stop marketing emails by following the unsubscribe instructions in
            the email, or by emailing {support}.
          </li>
        </ul>
        <p>
          You can also ask us what personal information we hold about you,
          or ask us to correct or delete it, by emailing {support}. We will
          confirm it is you before we act and answer within 45 days. We
          handle these requests for everyone, wherever you live, and we will
          not treat you differently for making one. If we say no, you can
          reply to ask us to reconsider.
        </p>
      </section>

      <section>
        <h2>Security</h2>
        <p>
          We limit who can access personal information, keep application
          documents in private storage, and rely on the security and
          encryption of our service providers. No system is perfectly
          secure, so please use a strong password and tell us right away if
          you think your account was misused.
        </p>
      </section>

      <section>
        <h2>Children</h2>
        <p>
          {BUSINESS.brand} is for adults. You must be 18 or older to create an
          account, order, or cook. We do not knowingly collect personal
          information from children under 13. If you believe a child has
          given us information, email {support} and we will delete it.
        </p>
      </section>

      <section>
        <h2>Changes to this policy</h2>
        <p>
          We will post any change on this page and update the date at the
          top. If a change is significant, we will also tell you in the app
          or by email before it takes effect.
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
