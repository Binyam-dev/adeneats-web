import { readStoreLinks } from "@/lib/stores";
import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import OrderMarketplace from "@/components/OrderMarketplace";
import { getServerSupabase } from "@/lib/supabase-server";
import { isUnconfiguredPreview } from "@/lib/order-preview";
import type { CookListing } from "@/lib/order-types";
import { COOK_LISTING_SELECT, PUBLIC_LISTING_LIMIT } from "@/lib/order-columns";

export const metadata: Metadata = {
  title: "Order",
  description:
    "Browse local cooks and menus near you on Aden Eats. Ordering happens in the app — this is a preview of what's cooking.",
};

export const revalidate = 60;

export default async function OrderPage() {
  const storeLinks = readStoreLinks();
  const { data: cooks, error } = isUnconfiguredPreview()
    ? { data: [] as CookListing[], error: null }
    : await getServerSupabase()
        .from("cook_listings")
        .select(COOK_LISTING_SELECT)
        .eq("is_published", true)
        .order("name")
        .limit(PUBLIC_LISTING_LIMIT)
        .returns<CookListing[]>();

  return (
    <>
      <Nav storeLinks={storeLinks} />

      <main id="main" className="flex-1">
        <section className="py-20 sm:py-24">
          <Container>
            <Reveal>
              <div className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-teal-text">
                Order
              </div>
              <h1 className="max-w-[20ch] text-hero font-display text-injera sm:text-[3.4rem]">
                See what&apos;s cooking near you.
              </h1>
              <p className="mt-5 max-w-[56ch] text-[1.05rem] text-injera-dim">
                A preview of the local cooks and menus on Aden Eats. Ordering
                and pickup scheduling happen in the app.
              </p>
            </Reveal>
          </Container>
        </section>

        <section
          className="pb-24"
          style={{
            backgroundImage:
              "radial-gradient(rgb(0 0 0 / 0.18) 1.5px, transparent 1.8px)," +
              "radial-gradient(rgb(245 235 220 / 0.05) 1px, transparent 1.6px)",
            backgroundSize: "26px 26px, 14px 14px",
            backgroundPosition: "0 0, 7px 7px",
          }}
        >
          <Container>
            {cooks && cooks.length > 0 ? (
              <OrderMarketplace cooks={cooks} />
            ) : (
              <Reveal>
                <div className="rounded-[var(--radius-panel)] border border-border bg-teff-panel px-10 py-16 text-center">
                  <h2 className="text-display-md font-display text-injera">
                    No cooks are live yet — check back soon.
                  </h2>
                  <p className="mx-auto mt-3 max-w-[48ch] text-injera-dim">
                    {error?.code === "PGRST205"
                      ? "The marketplace is being prepared. Join the waitlist for opening-day menus."
                      : "Know a great cook?"}
                  </p>
                  <Link
                    href="/cooks#waitlist"
                    className="mt-6 inline-block rounded-full bg-teal px-7 py-3.5 font-medium text-injera shadow-[0_6px_24px_rgb(29_158_117_/_0.35)] transition-transform hover:-translate-y-0.5"
                  >
                    Have them apply
                  </Link>
                </div>
              </Reveal>
            )}
          </Container>
        </section>
      </main>

      <Footer />
    </>
  );
}
