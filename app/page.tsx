import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import FidelMarquee from "@/components/FidelMarquee";
import CulturalStory from "@/components/CulturalStory";
import CoffeeCeremony from "@/components/CoffeeCeremony";
import IngredientJourney from "@/components/cinematic/IngredientJourney";
import CookStoryScene from "@/components/cinematic/CookStoryScene";
import AnimatedOrderDemo from "@/components/cinematic/AnimatedOrderDemo";
import HumanPayoffScene from "@/components/cinematic/HumanPayoffScene";
import CommunityCTA from "@/components/cinematic/CommunityCTA";
import RecipeDiscovery from "@/components/cinematic/RecipeDiscovery";
import StoryInterlude from "@/components/cinematic/StoryInterlude";
import { readStoreLinks } from "@/lib/stores";

// Aden Eats is an online marketplace with no storefront, so it is an Organization and a
// WebSite, not a LocalBusiness (which needs a street address and opening hours).
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://adeneats.com/#organization",
      name: "Aden Eats",
      legalName: "Aden Community Ventures LLC",
      url: "https://adeneats.com",
      description:
        "An Ethiopian and Eritrean food marketplace connecting local Habesha cooks with customers across the DMV.",
      areaServed: [
        { "@type": "AdministrativeArea", name: "Washington, DC" },
        { "@type": "AdministrativeArea", name: "Maryland" },
        { "@type": "AdministrativeArea", name: "Virginia" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "support@adeneats.com",
        availableLanguage: ["English", "Amharic"],
      },
      sameAs: ["https://instagram.com/adeneatsdmv"],
    },
    {
      "@type": "WebSite",
      "@id": "https://adeneats.com/#website",
      url: "https://adeneats.com",
      name: "Aden Eats",
      inLanguage: "en",
      publisher: { "@id": "https://adeneats.com/#organization" },
    },
  ],
};

export default function Home() {
  const storeLinks = readStoreLinks();

  return (
    <>
      <ScrollProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Nav storeLinks={storeLinks} />
      <main id="main" className="flex-1">
        <Hero storeLinks={storeLinks} />
        <FidelMarquee />
        <IngredientJourney />
        <CookStoryScene />
        <StoryInterlude />
        <AnimatedOrderDemo live={Boolean(storeLinks)} />
        <HumanPayoffScene />
        <RecipeDiscovery />
        <CulturalStory />
        <CoffeeCeremony />
        <CommunityCTA storeLinks={storeLinks} />
      </main>
      <Footer />
    </>
  );
}
