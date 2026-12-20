import { Link } from "react-router-dom";
import HreflangLinks from "@/components/HreflangLinks";
import { Helmet } from "react-helmet-async";
import AnimatedSection from "@/components/AnimatedSection";
import { CheckCircle, MapPin, Clock, ShieldCheck } from "lucide-react";
import projectImg from "@/assets/projects/proj53.webp";

import Breadcrumbs from "@/components/Breadcrumbs";
import NearbyAreas from "@/components/NearbyAreas";
import PriceTable from "@/components/PriceTable";
import { PRICES_COMMON, priceOfferCatalog } from "@/lib/prices";
const NEIGHBORHOODS = [
  "Indre By", "Nørrebro", "Østerbro", "Vesterbro", "Amager",
  "Valby", "Sydhavn", "Nordvest", "Brønshøj",
];

const FAQS = [
  {
    q: "Kan I male, mens jeg bor i lejligheden?",
    a: "Ofte kan vi tage ét rum ad gangen. Vi aftaler på forhånd, hvilke vægge der skal være fri, og hvor møblerne kan stå.",
  },
  {
    q: "Hvad koster en maler i timen?",
    a: "Timeprisen afhænger af opgaven. For maling af vægge er den vejledende timepris 625 kr. inkl. moms. Vi aftaler på forhånd, om arbejdet afregnes pr. time eller til en samlet pris.",
  },
  {
    q: "Hvor lang tid tager det at male en lejlighed i København?",
    a: "Det afhænger af antallet af rum, forarbejdet, tørretiden og adgangen til boligen. Send datoen for nøgleoverdragelse og den dag, rummene skal være klar, så vi kan vurdere tidsplanen.",
  },
  {
    q: "Hvilke oplysninger skal I bruge om adgang og parkering?",
    a: "Skriv gerne etage, om der er elevator, og hvor vi kan læsse materialer af. I en ejendom med bagtrappe eller gård må du gerne fortælle, hvilken indgang vi skal bruge.",
  },
  {
    q: "Maler I også for virksomheder i København?",
    a: "Ja, vi maler kontorer, butikker og fællesarealer. Vi kan aftale at arbejde i etaper eller uden for jeres åbningstid.",
  },
];

export default function MalerKobenhavn() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Malerarbejde i København",
    serviceType: "Malerarbejde",
    url: "https://manmaler.dk/maler-koebenhavn",
    provider: { "@id": "https://manmaler.dk/#organization" },
    areaServed: { "@type": "City", name: "København" },
    hasOfferCatalog: priceOfferCatalog(PRICES_COMMON),
  };

  return (
    <>
      <HreflangLinks daPath="/maler-koebenhavn" lang="da" />
      <Helmet>
        <title>Maler i København – priser på maling af lejlighed | MAN MALER</title>
        <meta
          name="description"
          content="Se malerpriser inkl. moms for vægge, lofter og træværk i København. Send billeder af din lejlighed, og få et tilbud på maling, reparationer eller renovering."
        />
        <meta
          name="keywords"
          content="maler københavn, malerfirma københavn, maler pris københavn, maler tilbud københavn, malerarbejde københavn, maler lejlighed københavn, maler østerbro, maler nørrebro"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://manmaler.dk/maler-koebenhavn" />

        <meta property="og:title" content="Maler i København – priser på maling af lejlighed | MAN MALER" />
        <meta
          property="og:description"
          content="Se malerpriser inkl. moms for vægge, lofter og træværk i København. Send billeder af din lejlighed, og få et tilbud på maling, reparationer eller renovering."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://manmaler.dk/maler-koebenhavn" />
        <meta property="og:image" content="https://manmaler.dk/og-image.jpg" />

        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Maler i København – priser på maling af lejlighed | MAN MALER" />
        <meta
          name="twitter:description"
          content="Se malerpriser inkl. moms for vægge, lofter og træværk i København. Send billeder af din lejlighed, og få et tilbud på maling, reparationer eller renovering."
        />
      </Helmet>

      {/* HERO */}
      <section className="relative py-8 sm:py-14 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 gradient-warm" />
        <div className="relative max-w-4xl mx-auto">
          <Breadcrumbs items={[{ name: "Forside", to: "/" }, { name: "Områder", to: "/omraader" }, { name: "Maler i København" }]} />
          <AnimatedSection>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
              Maler i København til lejligheder, huse og erhverv
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-6">
              Skal stuen have en ny farve, eller skal hele lejligheden stå klar, før du flytter ind? Vi maler vægge, lofter og træværk i København. Send et par billeder og din ønskede dato, så kan vi vurdere opgaven.
            </p>
            <Link
              to="/kontakt"
              className="inline-block bg-primary text-primary-foreground px-5 sm:px-8 py-4 rounded-lg font-semibold text-base sm:text-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              Send billeder og få et tilbud
            </Link>
            <Link to="/maler-koebenhavn#priser" className="inline-block px-5 py-4 font-semibold text-primary hover:underline">Se malerpriser i København ↓</Link>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-6 text-sm text-muted-foreground mt-6">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-primary" />
                Dækker hele København
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-primary" />
                Typisk svar inden for 24 timer
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-primary" />
                Gratis og uforpligtende tilbud
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section id="priser" className="py-14 px-6 bg-card scroll-mt-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-display font-semibold mb-4">Hvad koster en maler i København?</h2>
          <p className="mb-6 leading-relaxed text-muted-foreground">
            Vi beregner vægge og lofter hver for sig. Priserne her er vejledende og inkl. 25 % moms.
            Underlaget, farveskift og adgang har betydning for den endelige pris.
          </p>
          <PriceTable rows={PRICES_COMMON} />
          <div className="flex flex-wrap gap-x-6 gap-y-1 mt-5 ">
              <Link to="/priser#regneeksempel" className="py-2 font-medium text-primary hover:underline">Se eksemplet for en stue på 20 m² →</Link>
              <Link to="/priser" className="py-2 font-medium text-primary hover:underline">Alle malerpriser →</Link>
            </div>
          <Link className="inline-block mt-6 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-cta-hover" to="/kontakt">Send billeder og få et tilbud</Link>
        </div>
      </section>

      {/* CASE HIGHLIGHT */}
      <section className="py-12 px-6 bg-card">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <AnimatedSection>
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src={projectImg}
                alt="Maler med rulle ved vinduesparti i en lys lejlighed"
                loading="lazy"
                className="w-full h-72 object-cover"
              />
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-4 text-card-foreground">
              Hvad koster det at få malet en lejlighed i København?
            </h2>
            <p className="text-muted-foreground mb-4 leading-relaxed">I denne lejlighed omfattede opgaven både vægge, lofter og træværk. Vi klargjorde og spartlede overfladerne, før vi malede. Se især overgangen mellem væg og loft og kanterne langs træværket.</p>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              To lejligheder med samme gulvareal kan have vidt forskellige vægarealer. I en
              lejlighed med højt til loftet og mange små rum er der ofte mere at male.
              Skriv, om du ønsker en pris på væggene alene eller også på lofter, døre og paneler.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link to="/kontakt?opgave=indvendig" className="rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-cta-hover">Få tilbud på maling af din lejlighed</Link>
              <Link to="/referencer" className="inline-block py-2 text-primary font-medium hover:underline">Se flere billeder af vores malerarbejde →</Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-14 px-6 bg-warm-surface">
        <div className="max-w-5xl mx-auto">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h2 className="font-display font-semibold mb-3 text-xl">Maling af vægge og lofter i København</h2>
              <p className="leading-relaxed text-muted-foreground">Er der revner i loftet eller huller i væggen efter hylder? Send et billede fra døråbningen og et nærbillede af skaden. Så kan vi vurdere, hvilke <Link to="/ydelser/mindre-reparationer" className="underline underline-offset-2">reparationer</Link> der skal med i tilbuddet.</p>
            </div>
            <div>
              <h2 className="font-display font-semibold mb-3 text-xl">Skal boligen afleveres på en bestemt dato?</h2>
              <p className="leading-relaxed text-muted-foreground">Send datoen for nøgleaflevering og udlejers skriftlige krav. Vi afklarer, hvilke rum der skal males, og hvornår vi kan få adgang. Det gør det lettere at få malerarbejde, gulve og flytning til at passe sammen.</p>
            </div>
            <div>
              <h2 className="font-display font-semibold mb-3 text-xl">Fra første billede til skriftligt tilbud</h2>
              <p className="leading-relaxed text-muted-foreground">Skriv postnummer, etage og om der er elevator. Vi gennemgår billederne og spørger ind til det, der kan påvirke prisen. Når omfanget er afklaret, får du et tilbud med de aftalte flader, behandlinger og en tidsplan.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1 mt-5 ">
              <Link to="/ydelser/indendoers-maling#lejlighed" className="py-2 font-medium text-primary hover:underline">Maling af lejlighed →</Link>
              <Link to="/ydelser/maling-ved-fraflytning" className="py-2 font-medium text-primary hover:underline">Maling ved fraflytning →</Link>
            </div>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-4 font-display text-2xl font-semibold md:text-3xl">Renovering af lejlighed i København</h2>
          <p className="max-w-3xl leading-relaxed text-muted-foreground">
            Vil du dele en stue på Nørrebro, sætte en ældre lejlighed på Østerbro i stand eller skifte køkken før indflytning?
            Vi kan samle skillevægge, døre, gulve og malerarbejde i ét tilbud. Send en plantegning, hvis du vil flytte rundt på rummene.
            Vis os gerne, hvilke detaljer som stuk og gamle paneler du vil bevare.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/kontakt?opgave=renovering" className="rounded-lg bg-primary px-5 py-3 text-center font-semibold text-primary-foreground hover:bg-cta-hover">Få ét tilbud på renovering</Link>
            <Link to="/ydelser/renovering#lejlighed" className="py-2 font-medium text-primary hover:underline">Læs om totalrenovering →</Link>
          </div>
          <h2 className="mb-3 mt-10 font-display text-xl font-semibold">Maling af kontor i København</h2>
          <p className="max-w-3xl leading-relaxed text-muted-foreground">
            Skal et mødelokale deles op, eller skal hele kontoret males? Skriv, hvilke rum der skal være i brug under arbejdet, og om møbler og IT-udstyr er flyttet.
          </p>
          <Link to="/ydelser/erhvervsmaling#kontor" className="mt-2 inline-block py-2 font-medium text-primary hover:underline">Planlæg arbejdet på kontoret →</Link>
        </div>
      </section>

      {/* NEIGHBORHOODS */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-xl md:text-2xl font-display font-semibold mb-6 text-foreground text-center">
              Vi maler i alle bydele i København
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {NEIGHBORHOODS.map((n) => (
                <span
                  key={n}
                  className="px-4 py-2 rounded-full bg-warm-surface text-sm text-foreground border border-border"
                >
                  {n}
                </span>
              ))}
            </div>
            <p className="text-muted-foreground leading-relaxed text-center max-w-2xl mx-auto mt-8">
              Uanset om du bor på Østerbro, Nørrebro, Vesterbro eller Amager, aftaler vi besigtigelse
              og tidspunkt, så det passer dig. Det gælder alle postnumre i byen, fra København K til
              NV, S og Ø. Bor du på Frederiksberg, kan du læse om{" "}
              <Link to="/maler-frederiksberg" className="text-primary hover:underline">maler på Frederiksberg</Link>.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* LEJLIGHED, FRAFLYTNING, ERHVERV */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-6 text-foreground">
              Maler til kontorer, butikker og boligforeninger
            </h2>
            <div className="space-y-5 text-muted-foreground leading-relaxed">
              <p>
                Kontorer, butikker og boligforeninger males ofte uden for åbningstid, så driften
                kan fortsætte. Vi tilpasser vores program efter jeres, også{" "}
                <Link to="/ydelser/maler-aften-weekend" className="text-primary hover:underline">om aftenen og i weekenden</Link>.
                Se mere under{" "}
                <Link to="/ydelser/erhvervsmaling" className="text-primary hover:underline">erhvervsmaling</Link>{" "}
                eller vores{" "}
                <Link to="/b2b" className="text-primary hover:underline">B2B-samarbejde</Link>.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* SERVICES RECAP */}
      <section className="py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-8 text-foreground text-center">
              Vores ydelser i København
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Indendørs maling af lejligheder og huse",
                "Facademaling og udendørs maling",
                "Renovering, spartling og klargøring af overflader",
                "Erhvervsmaling til kontorer og butikker",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 text-muted-foreground">
                  <CheckCircle size={18} className="text-primary flex-shrink-0 mt-1" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="text-center mt-8 flex flex-col items-center gap-2">
              <Link to="/ydelser" className="inline-block py-1 text-primary font-medium hover:underline">
                Se alle vores malerydelser →
              </Link>
              <Link to="/ydelser/indendoers-maling" className="inline-block py-1 text-primary font-medium hover:underline">
                Indvendig maling i København →
              </Link>
              <Link to="/ydelser/facademaling" className="inline-block py-1 text-primary font-medium hover:underline">
                Facademaling i København →
              </Link>
              <Link to="/ydelser/renovering" className="inline-block py-1 text-primary font-medium hover:underline">
                Renovering i København →
              </Link>
              <Link to="/ydelser/erhvervsmaling" className="inline-block py-1 text-primary font-medium hover:underline">
                Erhvervsmaling i København →
              </Link>
              <Link to="/maler-roskilde" className="inline-block py-1.5 text-sm text-muted-foreground hover:underline">
                Bor du i Roskilde-området? Se vores side om maler i Roskilde →
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <NearbyAreas current="/maler-koebenhavn" />

      {/* FAQ */}
      <section className="py-12 px-6 bg-card">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection>
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-10 text-center text-card-foreground">
              Ofte stillede spørgsmål — Maler i København
            </h2>
            <div className="space-y-8">
              {FAQS.map((faq) => (
                <div key={faq.q}>
                  <h3 className="font-semibold text-lg text-card-foreground mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link to="/ofte-stillede-spoergsmaal" className="inline-block py-1 text-primary font-medium hover:underline">
                Se alle ofte stillede spørgsmål om malerarbejde →
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-28 px-6 overflow-hidden bg-primary">
        <AnimatedSection>
          <div className="relative max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-primary-foreground">
              Klar til at få malet i København?
            </h2>
            <p className="text-lg mb-10 text-primary-foreground/90">
              Kontakt os i dag for et gratis og uforpligtende tilbud.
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
