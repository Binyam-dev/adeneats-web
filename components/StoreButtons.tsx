import type { StoreLinks } from "@/lib/stores";

// Plain text buttons until the official store badge artwork is added.
export default function StoreButtons({
  links,
  className = "",
}: {
  links: StoreLinks;
  className?: string;
}) {
  const base =
    "inline-flex min-h-14 items-center rounded-full px-7 font-bold transition hover:-translate-y-0.5";
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a
        href={links.appStore}
        rel="noopener"
        className={`${base} bg-gold text-teff shadow-[0_18px_55px_rgb(226_169_59_/_0.28)]`}
      >
        Download on the App Store
      </a>
      <a
        href={links.playStore}
        rel="noopener"
        className={`${base} border border-injera/30 bg-black/10 text-injera backdrop-blur-md hover:border-injera/60 hover:bg-injera/10`}
      >
        Get it on Google Play
      </a>
    </div>
  );
}
