import { readStoreLinks } from "@/lib/stores";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Container from "@/components/Container";

/**
 * Shared layout for the policy pages (privacy, terms, refunds, cookies).
 * Every page using it shows a visible "draft" notice until a lawyer has
 * reviewed the text; pass reviewed to remove it.
 */
export default function LegalPage({
  title,
  updated,
  reviewed = false,
  children,
}: {
  title: string;
  updated: string;
  reviewed?: boolean;
  children: React.ReactNode;
}) {
  return (
    <>
      <Nav storeLinks={readStoreLinks()} />
      <main id="main" className="flex-1 py-20">
        <Container className="max-w-[72ch]">
          <h1 className="text-display-lg font-display text-injera">{title}</h1>
          <p className="mt-3 text-sm text-injera-dim">Last updated: {updated}</p>
          {!reviewed && (
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.1em] text-gold">
              Draft, pending legal review before launch
            </p>
          )}

          <div className="legal-prose mt-10 space-y-9 text-[0.95rem] leading-relaxed text-injera-dim [&_a]:text-teal-text [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mb-3 [&_h2]:mt-0 [&_h2]:text-display-md [&_h2]:font-display [&_h2]:text-injera [&_h3]:mb-2 [&_h3]:mt-5 [&_h3]:font-semibold [&_h3]:text-injera [&_ol]:mt-3 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_p+p]:mt-3 [&_strong]:text-injera [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
            {children}
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
