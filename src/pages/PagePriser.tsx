import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import AnimatedSection from "@/components/AnimatedSection";
import Breadcrumbs from "@/components/Breadcrumbs";
import ExploreLinks from "@/components/ExploreLinks";
import HreflangLinks from "@/components/HreflangLinks";
import PriceTable from "@/components/PriceTable";
import { CheckCircle, Clock, MapPin, ShieldCheck } from "lucide-react";
import { PRICES, PRICES_COMMON, PRICE_PATH, priceOfferCatalog } from "@/lib/prices";
import { EN_ROUTES, langPath, ORIGIN } from "@/lib/enRoutes";

type Lang = "da" | "en";

const link = "text-primary hover:underline";

const COPY = {
  da: {
    title: "Pris på malerarbejde pr. m² og pr. time | MAN MALER",
    description: "Se vores prisliste for malerarbejde pr. m² og pr. time inkl. moms. Sammenlign maling af vægge og lofter med spartling og filt, og få et skriftligt tilbud.",
    keywords:
      "maler priser, maler pris københavn, pris på malerarbejde, maling pr. m2, maler timepris, hvad koster en maler, malerpriser sjælland, spartling pris, tapetfjernelse pris",
    crumbHome: "Forside",
    crumbHere: "Priser",
    aria: "Brødkrumme",
    h1: "Malerpriser pr. m² og pr. time",
    lead: "Hvad koster det at male en stue? Start med de flader, du vil have malet. Her finder du vores vejledende priser i kroner inkl. 25 % moms. Den samlede pris afhænger blandt andet af underlaget, farven og adgangen til rummet.",
    points: ["København og hele Sjælland", "Svar inden for 24 timer", "Gratis og uforpligtende tilbud"],
    cta: "Få en pris på din opgave",
    listTitle: "Hvad koster malerarbejde pr. m²?",
    listIntro: "Vægge og lofter måles hver for sig. Fodlister regnes i løbende meter, mens døre med karm opgøres pr. stk. Vi aftaler, hvilken prisform der gælder for arbejdet, inden vi går i gang.",
    listNote:
      "Priserne er i DKK inkl. 25 % moms. Pris pr. time bruges, hvor opgaven ikke kan måles i m², stk. eller meter.",
    factorsTitle: "Hvad gør, at prisen bliver højere eller lavere?",
    factors: [
      "Underlaget: skal der spartles, rettes revner op eller tages tapet ned først?",
      "Malingen og antal strøg: almindelig vægmaling eller noget, der tåler mere slid i køkken og entré.",
      "Loftshøjden: høje lofter tager længere tid.",
      "Adgangen: fjerde sal uden elevator, parkering, og om du bor i boligen, mens vi arbejder.",
      "Tidspunktet: skal arbejdet ske om aftenen eller i weekenden?",
    ],
    notOnList: "Kan du ikke finde din opgave på listen, er det helt i orden. Skriv til os, så finder vi en pris. Du kan også læse om vores",
    linkIndoor: "indvendige maling",
    linkReno: "renovering",
    linkCommercial: "erhvervsmaling",
    orSee: ", eller se, hvordan vi",
    linkFlex: "tilpasser vores program",
    after: "efter dig.",
    b2bLead: "Er I et firma eller en entreprenør, kan I også",
    b2bLink: "leje malere og malerhold",
    and: "og",
    howTitle: "Få en pris på dit rum",
    howSend: "Skriv til os med:",
    howItems: [
      "Hvor boligen eller lokalet ligger",
      "Antal rum, loftshøjde og mål. Skriv gerne, om du oplyser gulvareal eller vægareal",
      "Hvad der skal males: vægge, lofter, træværk",
      "Billeder af rummene og eventuelle skader",
    ],
    howNote: "Send mål og billeder af væggene, især hvis der er revner, mørke farver eller løst tapet. Vi skriver i tilbuddet, hvordan materialer, afdækning, kørsel og oprydning indgår i prisen.",
    faqTitle: "Ofte stillede spørgsmål om priser",
    faqs: [
      { q: "Er priserne med moms?", a: "Ja. Alle priser på siden er i danske kroner og inkluderer 25 % moms." },
      {
        q: "Skal jeg lægge timeprisen oven i m²-prisen?",
        a: "Vi angiver i tilbuddet, hvordan hver opgave afregnes. Du skal ikke lægge de to kolonner sammen for den samme behandling.",
      },
      {
        q: "Kan jeg få en fast pris?",
        a: "Ja, når vi har afklaret opgaven og underlagets stand. Hvis noget er uklart på billederne, tager vi det med dig først.",
      },
      {
        q: "Hvad koster det at male vægge pr. m²?",
        a: "Maling af vægge i to strøg koster 65–150 kr./m² inkl. moms. Hvor i intervallet prisen lander, afhænger af underlag, farveskift og adgangsforhold.",
      },
      {
        q: "Hvad koster en maler i timen?",
        a: "Timeprisen ligger typisk mellem 593,75 og 812,50 kr. inkl. moms, afhængigt af arbejdet. Slibning ligger i den lave ende, mindre rettelser i den høje.",
      },
      {
        q: "Hvad er prisen på tapetsering?",
        a: `Ved timebetaling koster opsætning af almindeligt tapet ${PRICES[6].hour} i timen og tapet med mønstertilpasning ${PRICES[7].hour} i timen, inkl. moms. Send væggens mål og gerne et billede af tapetrullens etiket, så vi kan vurdere mønsteret og behovet for klargøring.`,
      },
      {
        q: "Hvorfor står nogle opgaver som \"efter opgaven\"?",
        a: "Fordi tiden varierer meget fra opgave til opgave, fx ved spartling af lofter, reparation af revner og tapetsering. Her giver billeder eller en besigtigelse det bedste grundlag for en pris.",
      },
      { q: "Gælder priserne hele Sjælland?", a: "Ja, priserne gælder i København og på resten af Sjælland." },
    ],
    cph: "Maler i København →",
    frb: "Maler på Frederiksberg →",
    moreFaq: "Flere spørgsmål om malerarbejde →",
    ctaTitle: "Klar til at få en pris?",
    ctaText: "Kontakt os i dag for et gratis og uforpligtende tilbud.",
    serviceName: "Malerarbejde",
    areas: ["København", "Sjælland"],
  },
  en: {
    title: "Painting prices | From 65 DKK/m² – MAN MALER",
    description:
      "MAN MALER painting prices in Copenhagen and Zealand: walls, ceilings, filling, wallpaper and doors. Prices in DKK incl. VAT and a free quote.",
    keywords:
      "painter prices, painter price Copenhagen, cost of painting, painting price per m2, painter hourly rate, how much does a painter cost, painting prices Zealand",
    crumbHome: "Home",
    crumbHere: "Prices",
    aria: "Breadcrumb",
    h1: "Painting prices in Copenhagen and across Zealand",
    lead: "Here is what the most common painting jobs cost. All prices are in Danish kroner and include 25% VAT.",
    points: ["Copenhagen and all of Zealand", "Reply within 24 hours", "Free, non-binding quote"],
    cta: "Get a free quote",
    listTitle: "Price list",
    listIntro:
      "Prices are indicative, because the final price depends on the job. Where it says \"depends on the job\", we give a price once we have seen photos or visited.",
    listNote:
      "Prices are in DKK incl. 25% VAT. The hourly price is used where the job cannot be measured in m², pieces or metres.",
    factorsTitle: "What makes the price higher or lower?",
    factors: [
      "The surface: does it need filling, crack repairs or wallpaper removal first?",
      "The paint and number of coats: ordinary wall paint or something that withstands more wear in a kitchen or hallway.",
      "Ceiling height: high ceilings take longer.",
      "Access: fourth floor without a lift, parking, and whether you live there while we work.",
      "Timing: does the work need to happen in the evening or at the weekend?",
    ],
    notOnList: "If you cannot find your job on the list, that is fine. Write to us and we will find a price. You can also read about our",
    linkIndoor: "interior painting",
    linkReno: "renovation",
    linkCommercial: "commercial painting",
    orSee: ", or see how we",
    linkFlex: "adapt our schedule",
    after: "to you.",
    b2bLead: "If you are a business or a contractor, you can also",
    b2bLink: "hire painters and painting teams",
    and: "and",
    howTitle: "How to get a price for your job",
    howSend: "Write to us with:",
    howItems: [
      "Where the home or premises are",
      "Number of rooms and roughly how many square metres",
      "What needs painting: walls, ceilings, woodwork",
      "Photos of the rooms and any damage",
    ],
    howNote:
      "You can add the photos directly in the contact form. We reply within 24 hours, and the quote is free and non-binding.",
    faqTitle: "Frequently asked questions about prices",
    faqs: [
      { q: "Do the prices include VAT?", a: "Yes. All prices on this page are in Danish kroner and include 25% VAT." },
      {
        q: "Is it a fixed price, or can it change?",
        a: "The prices on this page are indicative. Once we have seen the job, we can agree a fixed price, so you know what it comes to.",
      },
      {
        q: "What does it cost to paint walls per m²?",
        a: "Painting walls in two coats costs 65–150 DKK/m² incl. VAT. Where in that range the price lands depends on the surface, colour change and access.",
      },
      {
        q: "What does a painter cost per hour?",
        a: "The hourly rate is typically between 593.75 and 812.50 DKK incl. VAT, depending on the work. Sanding is at the low end, minor touch-ups at the high end.",
      },
      {
        q: "Why do some jobs say \"depends on the job\"?",
        a: "Because the time varies a lot from job to job, for example when filling ceilings, repairing cracks and hanging wallpaper. Photos or a visit give the best basis for a price.",
      },
      { q: "Do the prices apply across Zealand?", a: "Yes, the prices apply in Copenhagen and the rest of Zealand." },
    ],
    cph: "Painter in Copenhagen →",
    frb: "Painter in Frederiksberg →",
    moreFaq: "More questions about painting →",
    ctaTitle: "Ready for a price?",
    ctaText: "Contact us today for a free, non-binding quote.",
    serviceName: "Painting",
    areas: ["Copenhagen", "Zealand"],
  },
} as const;

function WallFinishPrices() {
  const [, , filling, felt, , finish] = PRICES_COMMON;
  return (
    <section id="spartling-og-filt" className="scroll-mt-24 bg-card px-6 py-12">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-4 font-display text-2xl font-semibold md:text-3xl">Hvad koster fuldspartling pr. m²?</h2>
        <p className="leading-relaxed text-muted-foreground">
          Vores vejledende pris for to lag spartel på vægge er fra {filling.min} kr. pr. m² inkl. moms.
          Har væggen gammelt tapet, løst puds eller dybe huller, vurderer vi forarbejdet særskilt.
          Vi skriver i tilbuddet, om slibning og grunding indgår.
        </p>
        <h3 className="mb-3 mt-6 text-lg font-semibold">Hvad er prisen på spartling og filt?</h3>
        <p className="leading-relaxed text-muted-foreground">
          På en klargjort væg koster opsætning af glasfilt fra {felt.min} kr. pr. m².
          Vil du have væggen færdigmalet, starter den samlede pris for spartling, grunding, glasfilt og maling
          ved {finish.min} kr. pr. m². Begge priser er inkl. moms.
        </p>
        {finish.min != null && (
          <p className="my-4 rounded-xl bg-warm-surface p-4 leading-relaxed">
            <strong>Eksempel med 20 m² væg</strong> · Den samlede behandling starter ved{" "}
            <strong>{(20 * finish.min).toLocaleString("da-DK")} kr. inkl. moms</strong>. Her måler vi selve væggen.
            De enkelte behandlinger skal ikke lægges oveni.
          </p>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link className="rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-cta-hover" to="/kontakt?opgave=renovering">Få tilbud på spartling og filt</Link>
          <Link className="py-2 font-medium text-primary hover:underline" to="/ydelser/renovering#nedtagning-af-tapet">Skal gammelt tapet fjernes først? →</Link>
          <Link className="py-2 font-medium text-primary hover:underline" to="/maler-roskilde#priser">Maler i Roskilde – fra tapet til glatte vægge →</Link>
        </div>
      </div>
    </section>
  );
}

function RoomExample() {
  const [wall, ceiling] = PRICES;
  if (!wall.min || !wall.max || !ceiling.min || ceiling.max !== ceiling.min) return null;
  const wallMin = 40 * wall.min;
  const wallMax = 40 * wall.max;
  const ceilingPrice = 20 * ceiling.min;
  const kr = (amount: number) => amount.toLocaleString("da-DK");

  return (
    <section className="px-6 py-12 bg-warm-surface scroll-mt-24" id="regneeksempel">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-4 text-2xl md:text-3xl font-display font-semibold">Regneeksempel for en stue på 20 m²</h2>
        <p className="leading-relaxed text-muted-foreground">En stue på 4 × 5 m har 20 m² gulv. Med 2,5 m til loftet er der 18 × 2,5 = 45 m² væg. Trækker vi 5 m² vinduer og døre fra i dette eksempel, er der 40 m² væg tilbage.</p>
        <h3 className="mt-6 mb-3 text-lg font-semibold">Hvad koster det at male vægge og loft hver for sig?</h3>
        <dl className="rounded-xl border border-border divide-y bg-card">
          <div className="flex flex-wrap justify-between gap-2 p-4">
            <dt>40 m² væg, 2 strøg</dt>
            <dd>{kr(wallMin)}–{kr(wallMax)} kr.</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2 p-4">
            <dt>20 m² plant loft</dt>
            <dd>{kr(ceilingPrice)} kr.</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2 p-4 font-semibold">
            <dt>I alt inkl. moms</dt>
            <dd>{kr(wallMin + ceilingPrice)}–{kr(wallMax + ceilingPrice)} kr.</dd>
          </div>
        </dl>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          Eksemplet omfatter kun vægge og loft. Spartling, træværk og andre ydelser er ikke regnet med.
          Vi beskriver i tilbuddet, hvordan materialer, afdækning, kørsel og oprydning indgår i prisen.
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-1 mt-5 ">
              <Link to="/maler-koebenhavn" className="py-2 font-medium text-primary hover:underline">Maler i København →</Link>
              <Link to="/ydelser/indendoers-maling#lejlighed" className="py-2 font-medium text-primary hover:underline">Maling af lejlighed →</Link>
              <Link to="/ydelser/indendoers-maling#spartling-og-filt" className="py-2 font-medium text-primary hover:underline">Spartling og filt →</Link>
            </div>
        <Link className="inline-block mt-6 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-cta-hover" to="/kontakt?opgave=indvendig">Få en pris på dit rum</Link>
      </div>
    </section>
  );
}

export default function PagePriser({ lang = "da" }: { lang?: Lang }) {
  const c = COPY[lang];
  const path = lang === "en" ? EN_ROUTES[PRICE_PATH] : PRICE_PATH;
  const url = `${ORIGIN}${path}`;
  const L = (daPath: string) => langPath(daPath, lang);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: c.serviceName,
    serviceType: c.serviceName,
    url,
    provider: { "@id": `${ORIGIN}/#organization` },
    areaServed: c.areas.map((name) => ({ "@type": "AdministrativeArea", name })),
    hasOfferCatalog: priceOfferCatalog(PRICES, lang),
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <HreflangLinks daPath={PRICE_PATH} lang={lang} />
      <Helmet>
        <title>{c.title}</title>
        <meta name="description" content={c.description} />
        <meta name="keywords" content={c.keywords} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={c.title} />
        <meta property="og:description" content={c.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${ORIGIN}/og-image.jpg`} />
        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={c.title} />
        <meta name="twitter:description" content={c.description} />
      </Helmet>

      {/* HERO */}
      <section className="relative py-28 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 gradient-warm" />
        <div className="relative max-w-4xl mx-auto">
          <Breadcrumbs items={[{ name: c.crumbHome, to: "/" }, { name: c.crumbHere }]} ariaLabel={c.aria} />
          <AnimatedSection>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">{c.h1}</h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10">{c.lead}</p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground mb-10">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-primary" />
                {c.points[0]}
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-primary" />
                {c.points[1]}
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-primary" />
                {c.points[2]}
              </div>
            </div>
            <Link
              to="/kontakt"
              className="inline-block bg-primary text-primary-foreground px-10 py-4 rounded-lg font-semibold text-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              {c.cta}
            </Link>
            {lang === "da" && (
              <div className="mt-4 flex flex-wrap justify-center gap-x-6">
                <Link className="py-2 font-medium text-primary hover:underline" to="/priser#regneeksempel">Se prisen for en stue på 20 m² ↓</Link>
                <Link className="py-2 font-medium text-primary hover:underline" to="/priser#spartling-og-filt">Priser på spartling og filt ↓</Link>
              </div>
            )}
          </AnimatedSection>
        </div>
      </section>

      {/* PRICE TABLE */}
      <section className="py-20 px-6 bg-card">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-4 text-card-foreground">{c.listTitle}</h2>
            <p className="text-muted-foreground leading-relaxed mb-8">{c.listIntro}</p>
            <div className="mb-6">
              <PriceTable rows={PRICES} lang={lang} />
            </div>
            <p className="text-sm text-muted-foreground">{c.listNote}</p>
          </AnimatedSection>
        </div>
      </section>

      {lang === "da" && <RoomExample />}
      {lang === "da" && <WallFinishPrices />}

      {/* WHAT AFFECTS PRICE */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-6 text-foreground">{c.factorsTitle}</h2>
            <ul className="space-y-3 mb-8">
              {c.factors.map((item) => (
                <li key={item} className="flex items-start gap-3 text-muted-foreground">
                  <CheckCircle size={18} className="text-primary flex-shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              {c.notOnList}{" "}
              <Link to={L("/ydelser/indendoers-maling")} className={link}>{c.linkIndoor}</Link>,{" "}
              <Link to={L("/ydelser/renovering")} className={link}>{c.linkReno}</Link> {c.and}{" "}
              <Link to={L("/ydelser/erhvervsmaling")} className={link}>{c.linkCommercial}</Link>
              {c.orSee}{" "}
              <Link to={L("/ydelser/maler-aften-weekend")} className={link}>{c.linkFlex}</Link> {c.after}
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              {c.b2bLead} <Link to={L("/b2b")} className={link}>{c.b2bLink}</Link>{lang === "en" ? " from us." : " hos os."}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* HOW TO GET PRICE */}
      <section className="py-20 px-6 bg-card">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="p-6 md:p-8 rounded-2xl bg-warm-surface border border-border">
              <h2 className="text-xl md:text-2xl font-display font-semibold mb-3 text-foreground">{c.howTitle}</h2>
              <p className="text-muted-foreground mb-3">{c.howSend}</p>
              <ul className="space-y-1 text-muted-foreground text-sm mb-4 list-disc pl-5">
                {c.howItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="text-muted-foreground text-sm mb-5">{c.howNote}</p>
              <Link
                to="/kontakt"
                className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:scale-105 transition-all duration-300"
              >
                {c.cta}
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection>
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-10 text-center text-foreground">{c.faqTitle}</h2>
            <div className="space-y-8">
              {c.faqs.map((faq) => (
                <div key={faq.q}>
                  <h3 className="font-semibold text-lg text-foreground mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground">{faq.a}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 text-center flex flex-col items-center gap-1">
              <Link to={L("/maler-koebenhavn")} className="inline-block py-1 text-primary font-medium hover:underline">
                {c.cph}
              </Link>
              <Link to={L("/maler-frederiksberg")} className="inline-block py-1 text-primary font-medium hover:underline">
                {c.frb}
              </Link>
              <Link to={L("/ofte-stillede-spoergsmaal")} className="inline-block py-1 text-primary font-medium hover:underline">
                {c.moreFaq}
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <ExploreLinks />

      {/* CTA */}
      <section className="relative py-28 px-6 overflow-hidden bg-primary">
        <AnimatedSection>
          <div className="relative max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-primary-foreground">{c.ctaTitle}</h2>
            <p className="text-lg mb-10 text-primary-foreground/90">{c.ctaText}</p>
            <Link
              to="/kontakt"
              className="inline-block bg-primary-foreground text-primary px-10 py-4 rounded-lg font-semibold text-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              {c.cta}
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </>
  );
}
