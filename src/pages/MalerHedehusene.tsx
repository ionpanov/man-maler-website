import { Link } from "react-router-dom";
import HreflangLinks from "@/components/HreflangLinks";
import { Helmet } from "react-helmet-async";
import AnimatedSection from "@/components/AnimatedSection";
import { CheckCircle, MapPin, Clock, ShieldCheck } from "lucide-react";
import exteriorImg from "@/assets/exterior.webp";

import Breadcrumbs from "@/components/Breadcrumbs";
import LocalQuote from "@/components/LocalQuote";
import NearbyAreas from "@/components/NearbyAreas";
const AREAS = ["Hedehusene by", "Baldersbrønde", "Fløng", "Reerslev"];

const KEY_TAKEAWAYS = [
  "Villaerne i Hedehusene er ofte 40-60 år gamle, og facader, vinduer og træværk trænger typisk til afrensning og grunder før ny maling.",
  "Kælder og bryggers kræver ofte en anden type maling end resten af huset på grund af fugt.",
  "Et samlet tilbud på facade og indvendig maling sparer tid, hvis begge opgaver alligevel skal løses.",
  "Book i god tid i foråret og efteråret, hvor efterspørgslen på facademaling er størst.",
];

const ROOM_TABLE = [
  {
    p: "Stue og opholdsrum",
    d: "Rolig, ensartet vægfarve der holder i mange år uden at virke kedelig.",
    h: "Vælg nuance efter lysindfald — mange villastuer i Hedehusene har store vinduespartier mod have.",
  },
  {
    p: "Soveværelse",
    d: "Mat eller halvmat finish, der dæmper genskin og giver et roligt udtryk.",
    h: "Mindre slidstærk maling er oftest fint, da rummet bruges mindre intensivt end f.eks. køkken eller entré.",
  },
  {
    p: "Kælder og bryggers",
    d: "Fugtspærrende maling eller særlig kælderbehandling, afhængigt af fugtniveau.",
    h: "Mange af villaernes kældre har naturlig fugt — forarbejdet bør altid vurderes på stedet, før maling vælges.",
  },
  {
    p: "Træværk, døre og vinduer",
    d: "Slidstærk træmaling med god hæftning, der tåler vejrskift og berøring.",
    h: "Afrensning af gammel, afskallet maling og korrekt grunder er afgørende på ældre villaer.",
  },
  {
    p: "Facade",
    d: "Vejrbestandig facademaling, der passer til husets murværk, puds eller træbeklædning.",
    h: "Kræver grundig afrensning og eventuel reparation af puds eller revner før maling.",
  },
  {
    p: "Garage og udhus",
    d: "Robust udendørs maling, ofte med samme farve som hovedhuset for et ensartet udtryk.",
    h: "Kan med fordel kombineres med facademaling af hovedhuset for at spare stillads/opstilling.",
  },
];

const FAQS = [
  {
    q: "Kan I også hjælpe med et enkelt værelse?",
    a: "Ja. Vis os gerne hele rummet, og skriv om det gælder vægge, loft eller begge dele.",
  },
  {
    q: "Maler I villaer i Hedehusene?",
    a: "Ja. Hedehusene tæt på Roskilde har overvejende villakvarterer, og vi udfører både facademaling og indendørs maling af villaer i området.",
  },
  {
    q: "Hvor langt dækker I fra Hedehusene?",
    a: "Vi dækker Hedehusene og de nærliggende områder som Baldersbrønde, Fløng og Reerslev, samt hele Roskilde-området.",
  },
  {
    q: "Kan I hjælpe med renovering før maling?",
    a: "Ja, vi udfører gerne spartling og klargøring af overflader, før vi maler, så resultatet holder i mange år.",
  },
  {
    q: "Hvad koster det at få malet en villa i Hedehusene?",
    a: "Prisen afhænger af husets størrelse og stand. Vi giver altid et gratis og uforpligtende tilbud, efter vi har set opgaven.",
  },
  {
    q: "Kan kælder og bryggers også males?",
    a: "Ja. Mange villaer i Hedehusene har kælder eller bryggers, hvor fugt kan være en udfordring. Vi vurderer underlaget og bruger fugtspærrende maling, hvis det er relevant, før vi anbefaler en løsning.",
  },
  {
    q: "Maler I også garager og udhuse?",
    a: "Ja, vi maler gerne garager, udhuse og carporte som en del af en større opgave, eller som en selvstændig mindre opgave ved siden af hovedhuset.",
  },
];

export default function MalerHedehusene() {
  return (
    <>
      <HreflangLinks daPath="/maler-hedehusene" lang="da" />
      <Helmet>
        <title>Maler i Hedehusene – lokalt malerfirma | MAN MALER</title>
        <meta
          name="description"
          content="Vi holder til i Hedehusene. Få tilbud på maling af vægge, lofter og træværk, reparation af huller eller en ny skillevæg med dør."
        />
        <meta
          name="keywords"
          content="maler hedehusene, malerfirma hedehusene, indvendig maling hedehusene, facademaling hedehusene, maler baldersbrønde"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://manmaler.dk/maler-hedehusene" />

        <meta property="og:title" content="Maler i Hedehusene – lokalt malerfirma | MAN MALER" />
        <meta
          property="og:description"
          content="Vi holder til i Hedehusene. Få tilbud på maling af vægge, lofter og træværk, reparation af huller eller en ny skillevæg med dør."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://manmaler.dk/maler-hedehusene" />
        <meta property="og:image" content="https://manmaler.dk/og-image.jpg" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Maler i Hedehusene – lokalt malerfirma | MAN MALER" />
        <meta
          name="twitter:description"
          content="Vi holder til i Hedehusene. Få tilbud på maling af vægge, lofter og træværk, reparation af huller eller en ny skillevæg med dør."
        />
      </Helmet>

      {/* HERO */}
      <section className="relative py-16 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 gradient-warm" />
        <div className="relative max-w-4xl mx-auto">
          <Breadcrumbs items={[{ name: "Forside", to: "/" }, { name: "Områder", to: "/omraader" }, { name: "Maler i Hedehusene" }]} />
          <AnimatedSection>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
              Maler i Hedehusene til maling og renovering
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10">
              Vi holder til i Hedehusene og kører også til blandt andet Fløng, Baldersbrønde og Reerslev. Skal du have malet i en lejlighed i Nærheden eller sat et hus i stand, kan vi aftale arbejdet rum for rum.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground mb-10">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-primary" />
                Dækker Hedehusene og omegn
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-primary" />
                Svar inden for 24 timer
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-primary" />
                Gratis og uforpligtende tilbud
              </div>
            </div>
            <Link
              to="/kontakt"
              className="inline-block bg-primary text-primary-foreground px-5 py-4 rounded-lg font-semibold text-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              Få en pris i Hedehusene
            </Link>
            <div className="mt-3">
              <Link to="/maler-hedehusene#priser" className="inline-block py-2 font-semibold text-primary hover:underline">Se malerpriser ↓</Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="bg-warm-surface px-6 py-10">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-3 font-display text-2xl font-semibold md:text-3xl">Dit lokale malerfirma i Hedehusene</h2>
          <p className="max-w-3xl leading-relaxed text-muted-foreground">
            Skal stuen males, mens I stadig bor i huset? Fortæl os, hvilke rum I kan undvære først.
            Er væggene i god stand, kan du nøjes med at bede om en pris på maling.
            Har du taget reoler ned, så vis os også hullerne og farveforskellen bag dem.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link className="rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-cta-hover" to="/kontakt?opgave=indvendig">Få tilbud på indvendig maling</Link>
            <Link className="py-2 font-medium text-primary hover:underline" to="/ydelser/mindre-reparationer">Sådan vurderer vi små skader →</Link>
          </div>
        </div>
      </section>

      <LocalQuote
        heading="Ny skillevæg med dør i Hedehusene"
        prices={["finish", "skirting", "door"]}
        service="renovering"
        action="Få pris på en skillevæg"
      >
        <p>Skal der være plads til et kontor eller et ekstra børneværelse? Markér gerne på en plantegning, hvor skillevæggen skal stå, og hvilken vej døren skal åbne. Angiv også længde og loftshøjde.</p>
        <p>Vi kan bygge væggen i gips og montere karm, dør og fodlister. Fortæl, om du ønsker den afleveret klar til maling eller færdigmalet på begge sider.</p>
        <Link className="inline-block py-1 font-medium text-primary hover:underline" to="/ydelser/renovering#gipsvaegge">Se, hvad der indgår i en ny gipsvæg →</Link>
      </LocalQuote>

      <section className="py-14 px-6 bg-warm-surface">
        <div className="max-w-5xl mx-auto">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h2 className="font-display font-semibold mb-3 text-xl">Fra nøgleoverdragelse til indflytning</h2>
              <p className="leading-relaxed text-muted-foreground">Har du en kort periode mellem overtagelse og indflytning, så send os begge datoer. Vi ser på, hvilke rum der skal være klar først, og hvornår andre håndværkere skal til.</p>
            </div>
            <div>
              <h2 className="font-display font-semibold mb-3 text-xl">Hus, vinduer og udvendigt træværk</h2>
              <p className="leading-relaxed text-muted-foreground">Skal vi vurdere mere end én side af huset, så tag billeder fra haven og vejen. Fortæl os, om vinduer og udhæng også skal med, så tilbuddet dækker de rigtige flader.</p>
            </div>
            <div>
              <h2 className="font-display font-semibold mb-3 text-xl">Hvad skal tilbuddet dække?</h2>
              <p className="leading-relaxed text-muted-foreground">Send en kort beskrivelse af boligen, hvilke rum det drejer sig om, og hvad du vil have ændret. Vi vender tilbage, hvis vi har brug for mål eller flere billeder.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1 mt-5 ">
              <Link to="/ydelser/indendoers-maling" className="py-2 font-medium text-primary hover:underline">Indvendig maling →</Link>
              <Link to="/ydelser/facademaling" className="py-2 font-medium text-primary hover:underline">Facademaling →</Link>
              <Link to="/om-os" className="py-2 font-medium text-primary hover:underline">Om Ion og Victoria →</Link>
            </div>
        </div>
      </section>

      {/* AREAS */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-xl md:text-2xl font-display font-semibold mb-6 text-foreground text-center">
              Vi dækker Hedehusene og omegn
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              {AREAS.map((a) => (
                <span
                  key={a}
                  className="px-4 py-2 rounded-full bg-warm-surface text-sm text-foreground border border-border"
                >
                  {a}
                </span>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* SERVICE HIGHLIGHT */}
      <section className="py-20 px-6 bg-card">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <AnimatedSection>
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src={exteriorImg}
                alt="Facademaling af villa"
                loading="lazy"
                className="w-full h-72 object-cover"
              />
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-4 text-card-foreground">
              Facademaling af villaer
            </h2>
            <p className="text-muted-foreground mb-4">
              Facademaling er en af de mest efterspurgte opgaver i
              Hedehusene — ofte kombineret med vinduesmaling og mindre
              reparationer af puds eller træværk.
            </p>
            <p className="text-muted-foreground mb-6">
              Vi bruger vejrbestandige materialer og rådgiver gerne om
              farvevalg, der passer til husets stil.
            </p>
            <Link
              to="/referencer"
              className="inline-block py-1 text-primary font-medium hover:underline"
            >
              Se eksempler på vores arbejde →
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ARTICLE — MALING I VILLAEN RUM FOR RUM */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-6 text-foreground">
              Sådan vælger du den rigtige maling i din villa i Hedehusene
            </h2>
            <div className="space-y-5 text-muted-foreground leading-relaxed mb-10">
              <p>
                Villaerne i Hedehusene er typisk 40-60 år gamle, med en
                blanding af murstensfacader, pudsede flader og
                træbeklædning. Det betyder, at både det indvendige og det
                udvendige malerarbejde ofte kræver mere forarbejde end på en
                nyere bolig — gammel, afskallet maling skal fjernes, puds og
                træværk skal repareres, og underlaget skal grundes korrekt,
                før den nye maling kan give et holdbart resultat.
              </p>
              <p>
                Indvendigt er det især kælderen og bryggerset, der stiller
                særlige krav. Mange af husene har naturlig fugt i
                kælderetagen, og her er det vigtigt at vurdere, om der skal
                bruges en fugtspærrende maling, eller om fugtproblemet bør
                løses, før der males. Stue, soveværelser og øvrige
                opholdsrum kan derimod oftest males med almindelig
                vægmaling, blot tilpasset lysforhold og rummets brug.
              </p>
              <p>
                Udvendigt er facademaling den mest efterspurgte opgave i
                Hedehusene, ofte kombineret med maling af vinduer, døre og
                garage eller udhus. Her giver det god mening at samle
                opgaverne i ét tilbud, så stillads eller lift kun skal
                opstilles én gang, og hele husets ydre fremstår ensartet.
              </p>
            </div>

            <h3 className="text-lg font-display font-semibold mb-4 text-foreground">
              Overblik: maling efter rum og flade
            </h3>

            {/* Mobile: stacked cards, no horizontal scroll */}
            <div className="grid gap-4 mb-10 md:hidden">
              {ROOM_TABLE.map((row) => (
                <div key={row.p} className="p-4 rounded-xl bg-warm-surface border border-border">
                  <p className="font-semibold text-foreground mb-2">{row.p}</p>
                  <p className="text-sm text-muted-foreground mb-2">
                    <span className="font-medium text-foreground">Vigtige egenskaber: </span>
                    {row.d}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Forarbejde: </span>
                    {row.h}
                  </p>
                </div>
              ))}
            </div>

            {/* Tablet/desktop: full table, no scroll needed */}
            <div className="hidden md:block mb-10">
              <table className="w-full text-sm border-collapse table-fixed">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="py-3 pr-4 font-semibold text-foreground w-1/5">Rum eller flade</th>
                    <th className="py-3 pr-4 font-semibold text-foreground w-2/5">Vigtige egenskaber</th>
                    <th className="py-3 font-semibold text-foreground w-2/5">Forarbejde og opmærksomhedspunkter</th>
                  </tr>
                </thead>
                <tbody>
                  {ROOM_TABLE.map((row) => (
                    <tr key={row.p} className="border-b border-border align-top">
                      <td className="py-3 pr-4 font-medium text-foreground">{row.p}</td>
                      <td className="py-3 pr-4 text-muted-foreground">{row.d}</td>
                      <td className="py-3 text-muted-foreground">{row.h}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-display font-semibold mb-4 text-foreground">
              Sådan kommer du godt i gang
            </h3>
            <ul className="space-y-2">
              {[
                "Beskriv hvilke rum og flader der skal males, både inde og ude.",
                "Nævn eventuel fugt i kælder eller bryggers, så vi kan vurdere behovet for fugtspærrende maling.",
                "Få et samlet tilbud, hvis facade, vinduer og garage/udhus skal males samtidig.",
                "Aftal besigtigelse, så forarbejde og antal behandlinger kan vurderes korrekt.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-muted-foreground">
                  <CheckCircle size={18} className="text-primary flex-shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </section>

      {/* ARTICLE — MAN MALER I HEDEHUSENE */}
      <section className="py-20 px-6 bg-card">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Skal villaen i Hedehusene have ny facademaling, eller trænger
              stuen, soveværelserne eller kælderen til et friskt lag indvendigt?
              MAN MALER er din lokale maler i Hedehusene-området, tæt på
              Roskilde, med erfaring i både ældre villaers facader og
              indvendig renovering. Vi giver altid et gratis, uforpligtende
              tilbud, efter vi har set opgaven.
            </p>

            <div className="p-6 rounded-xl bg-warm-surface border border-border mb-10">
              <h4 className="font-display font-semibold mb-3 text-foreground">
                ⚡ Kort opsummeret
              </h4>
              <ul className="space-y-2">
                {KEY_TAKEAWAYS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-muted-foreground text-sm">
                    <CheckCircle size={16} className="text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-6 text-card-foreground">
              MAN MALER: villa-specialister tæt på Roskilde
            </h2>
            <div className="space-y-5 text-muted-foreground leading-relaxed">
              <p>
                Hedehusene er kendetegnet ved rolige villakvarterer, og det
                betyder, at vi ofte arbejder med hele huset som helhed —
                facade, vinduer, garage og have på den ene side, og stue,
                soveværelser og kælder på den anden. Den kombination kræver
                en maler, der kan vurdere både udvendige og indvendige
                overflader samlet, så arbejdet planlægges mest muligt
                effektivt for dig som boligejer.
              </p>
              <p>
                Nærheden til Roskilde betyder, at vi hurtigt kan rykke ud til
                besigtigelse og opstart af opgaver i Hedehusene,
                Baldersbrønde, Fløng og Reerslev. Vi lægger vægt på at
                besigtige huset, før vi giver et tilbud, så du får et
                realistisk billede af forarbejde, tidsplan og pris — uanset
                om det drejer sig om en enkelt facade eller en større,
                samlet renovering.
              </p>
              <p>
                Kontakt MAN MALER, hvis du vil have en uforpligtende vurdering
                af dit hus i Hedehusene-området. Med billeder eller en kort
                beskrivelse kan vi ofte give en indledende vurdering hurtigt;
                ved større opgaver er en besigtigelse altid den bedste vej
                til et præcist tilbud.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* SERVICES RECAP */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-8 text-foreground text-center">
              Vores ydelser i Hedehusene
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Facademaling og udendørs vedligeholdelse",
                "Indendørs maling af villaer",
                "Renovering, spartling og klargøring af overflader",
                "Træbeskyttelse af vinduer, døre og hegn",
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
              <Link to="/priser" className="inline-block py-1 text-primary font-medium hover:underline">
                Se priser på malerarbejde →
              </Link>
              <Link to="/ydelser/indendoers-maling" className="inline-block py-1 text-primary font-medium hover:underline">
                Indvendig maling i Hedehusene →
              </Link>
              <Link to="/ydelser/facademaling" className="inline-block py-1 text-primary font-medium hover:underline">
                Facademaling i Hedehusene →
              </Link>
              <Link to="/ydelser/renovering" className="inline-block py-1 text-primary font-medium hover:underline">
                Renovering i Hedehusene →
              </Link>
              <Link to="/ydelser/erhvervsmaling" className="inline-block py-1 text-primary font-medium hover:underline">
                Erhvervsmaling i Hedehusene →
              </Link>
              <Link to="/omraader" className="inline-block py-1.5 text-sm text-muted-foreground hover:underline">
                Se alle de områder, vi dækker →
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <NearbyAreas current="/maler-hedehusene" />

      {/* FAQ */}
      <section className="py-20 px-6 bg-card">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection>
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-10 text-center text-card-foreground">
              Ofte stillede spørgsmål — Maler i Hedehusene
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
              Klar til at få malet i Hedehusene?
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
