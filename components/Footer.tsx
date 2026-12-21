import Link from "next/link";
import Container from "./Container";
import { BUSINESS } from "@/lib/business";

const legalLinks = [
  ["/support", "Support"],
  ["/privacy", "Privacy"],
  ["/terms", "Terms"],
  ["/refunds", "Refunds"],
  ["/cookies", "Cookies"],
  ["/delete-account", "Delete account"],
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <Container className="flex flex-wrap items-start justify-between gap-8 text-sm text-injera-dim">
        <div className="space-y-1">
          <p>
            © {new Date().getFullYear()} {BUSINESS.legalName}
          </p>
          <p>{BUSINESS.brand} is operated by {BUSINESS.legalName}, {BUSINESS.entity}.</p>
          <p>
            Contact:{" "}
            <a
              href={`mailto:${BUSINESS.supportEmail}`}
              className="underline underline-offset-2 transition-colors hover:text-injera"
            >
              {BUSINESS.supportEmail}
            </a>
          </p>
        </div>
        <nav aria-label="Legal and social links" className="flex flex-wrap gap-x-6 gap-y-3">
          <a
            href="https://instagram.com/adeneatsdmv"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-6 items-center transition-colors hover:text-injera"
          >
            Instagram<span className="sr-only"> (opens in a new tab)</span>
          </a>
          {legalLinks.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="inline-flex min-h-6 items-center transition-colors hover:text-injera"
            >
              {label}
            </Link>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
