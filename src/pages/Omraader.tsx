import { Link } from "react-router-dom";
import HreflangLinks from "@/components/HreflangLinks";
import { Helmet } from "react-helmet-async";
import AnimatedSection from "@/components/AnimatedSection";
import { MapPin } from "lucide-react";

import Breadcrumbs from "@/components/Breadcrumbs";
import ExploreLinks from "@/components/ExploreLinks";
import { painterIn, REGIONS, cityByPath } from "@/lib/cities";
const GROUPS = REGIONS.map((region) => ({
  title: region.title,
  cities: region.paths.map((path) => cityByPath(path)!),
}));

export default function Omraader() {
  return (
    <>
      <HreflangLinks daPath="/omraader" lang="da" />
      <Helmet>
        <title>Maler på Sjælland – se vores områder og find din by</title>
        <meta
          name="description"
          content="MAN MALER kører fra Hedehusene til København, Vestegnen og resten af Sjælland. Find din by, eller send postnummer og en kort beskrivelse af opgaven."
        />
        <meta
          name="keywords"
          content="malerfirma sjælland, maler ballerup, maler køge, maler hillerød, maler helsingør, maler greve, maler gentofte"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://manmaler.dk/omraader" />

        <meta property="og:title" content="Maler på Sjælland – se vores områder og find din by" />
        <meta
          property="og:description"
          content="MAN MALER kører fra Hedehusene til København, Vestegnen og resten af Sjælland. Find din by, eller send postnummer og en kort beskrivelse af opgaven."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://manmaler.dk/omraader" />
        <meta property="og:image" content="https://manmaler.dk/og-image.jpg" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Maler på Sjælland – se vores områder og find din by" />
        <meta
          name="twitter:description"
          content="MAN MALER kører fra Hedehusene til København, Vestegnen og resten af Sjælland. Find din by, eller send postnummer og en kort beskrivelse af opgaven."
        />
      </Helmet>

      {/* HERO */}
      <section className="relative py-28 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 gradient-warm" />
        <div className="relative max-w-4xl mx-auto">
          <Breadcrumbs items={[{ name: "Forside", to: "/" }, { name: "Områder" }]} />
          <AnimatedSection>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
              Her udfører vi malerarbejde på Sjælland
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10">
              Vi kører ud fra Hedehusene. Find din by herunder for at se, hvilke opgaver vi kan hjælpe med i dit område. Du er også velkommen til at sende dit postnummer direkte til os.
            </p>
            <Link
              to="/kontakt"
              className="inline-block bg-primary text-primary-foreground px-10 py-4 rounded-lg font-semibold text-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              Send mit postnummer og min opgave
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* CITY DIRECTORY, GROUPED */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto space-y-16">
          {GROUPS.map((group, gi) => (
            <AnimatedSection key={group.title} delay={gi * 0.1}>
              <h2 className="text-2xl md:text-3xl font-display font-semibold mb-6 text-foreground">
                {group.title}
              </h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {group.cities.map((city) => (
                  <Link
                    key={city.path}
                    to={city.path}
                    className="flex items-center gap-2 p-4 rounded-xl bg-card border border-border shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all text-sm font-medium text-foreground"
                  >
                    <MapPin size={16} className="text-primary flex-shrink-0" />
                    {painterIn(city.name)}
                  </Link>
                ))}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      <ExploreLinks showAreas={false} />

      <section className="py-14 px-6 bg-warm-surface">
        <div className="max-w-5xl mx-auto">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h2 className="font-display font-semibold mb-3 text-xl">København og Frederiksberg</h2>
              <p className="leading-relaxed text-muted-foreground">Skal en lejlighed males, mens du bor der, eller i dagene mellem to flytninger? Skriv gerne etage, adgang og den dato, hvor rummene skal være klar.</p>
            </div>
            <div>
              <h2 className="font-display font-semibold mb-3 text-xl">Vestegnen og Roskilde</h2>
              <p className="leading-relaxed text-muted-foreground">Vi hjælper med både enkelte rum og hele boliger. Skal vi give en pris på et hus, må du gerne dele opgaven op i indvendigt og udvendigt arbejde.</p>
            </div>
            <div>
              <h2 className="font-display font-semibold mb-3 text-xl">Nordsjælland og det øvrige Sjælland</h2>
              <p className="leading-relaxed text-muted-foreground">Send postnummer, omfang og ønsket tidspunkt. Så kan vi afklare, hvornår vi kan løse opgaven, og hvordan kørsel indgår i tilbuddet.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1 mt-5 ">
              <Link to="/maler-koebenhavn" className="py-2 font-medium text-primary hover:underline">Maler i København →</Link>
              <Link to="/maler-frederiksberg" className="py-2 font-medium text-primary hover:underline">Maler på Frederiksberg →</Link>
              <Link to="/maler-greve" className="py-2 font-medium text-primary hover:underline">Maler i Greve →</Link>
              <Link to="/maler-hedehusene" className="py-2 font-medium text-primary hover:underline">Maler i Hedehusene →</Link>
            </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-28 px-6 overflow-hidden bg-primary">
        <AnimatedSection>
          <div className="relative max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-primary-foreground">
              Min by står ikke på listen. Kan I stadig hjælpe?
            </h2>
            <p className="text-lg mb-10 text-primary-foreground/90">
              Send postnummer og en kort beskrivelse, så vender vi tilbage om mulighederne.
            </p>
            <Link
              to="/kontakt"
              className="inline-block bg-primary-foreground text-primary px-10 py-4 rounded-lg font-semibold text-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              Få et gratis tilbud
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </>
  );
}
