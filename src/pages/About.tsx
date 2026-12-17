import { Link } from "react-router-dom";
import { useI18n } from "@/lib/i18n";
import AnimatedSection from "@/components/AnimatedSection";
import { CheckCircle, MapPin } from "lucide-react";
import ab1 from "@/assets/ab1.webp";
import ab2 from "@/assets/ab2.webp";
import ab3 from "@/assets/ab3.webp";
import { Helmet } from "react-helmet-async";

import foundersImg from "@/assets/vicion4.webp";

import ExploreLinks from "@/components/ExploreLinks";
export default function About() {
  const { t, lang } = useI18n();

  const highlights = [
    "Professionel og pålidelig service",
    "Høj kvalitet og præcision",
    "Mange tilfredse kunder",
  ];

  const coverageCities = [
    "København", "Frederiksberg", "Hvidovre", "Rødovre", "Herlev",
    "Glostrup", "Ballerup", "Taastrup", "Albertslund", "Ishøj",
    "Brøndby", "Lyngby", "Gentofte", "Roskilde", "Hedehusene",
    "Greve", "Køge", "Hillerød", "Helsingør", "Næstved",
  ];

  const cityLinks: Record<string, string> = {
    "København": "/maler-koebenhavn",
    "Frederiksberg": "/maler-frederiksberg",
    "Hvidovre": "/maler-hvidovre",
    "Rødovre": "/maler-rodovre",
    "Herlev": "/maler-herlev",
    "Glostrup": "/maler-glostrup",
    "Ballerup": "/maler-ballerup",
    "Taastrup": "/maler-taastrup",
    "Albertslund": "/maler-albertslund",
    "Ishøj": "/maler-ishoj",
    "Brøndby": "/maler-brondby",
    "Lyngby": "/maler-lyngby",
    "Gentofte": "/maler-gentofte",
    "Roskilde": "/maler-roskilde",
    "Hedehusene": "/maler-hedehusene",
    "Greve": "/maler-greve",
    "Køge": "/maler-koge",
    "Hillerød": "/maler-hillerod",
    "Helsingør": "/maler-helsingor",
    "Næstved": "/maler-naestved",
  };
  return (
<>
<Helmet>

<title>Om MAN MALER – mød Ion og Victoria fra Hedehusene</title>

<meta
name="description"
content="Mød Ion og Victoria bag MAN MALER. Læs, hvem der planlægger opgaven, og hvordan vi aftaler pris og omfang for dit malerarbejde på Sjælland."
/>

<meta
name="keywords"
content="malerfirma københavn, om malerfirma, professionel maler sjælland, lokalt malerfirma, maler ballerup, maler roskilde"
/>

<meta name="robots" content="index, follow" />

<link rel="canonical" href="https://manmaler.dk/om-os" />

{/* OpenGraph */}

<meta property="og:title" content="Om MAN MALER – mød Ion og Victoria fra Hedehusene" />

<meta
property="og:description"
content="Mød Ion og Victoria bag MAN MALER. Læs, hvem der planlægger opgaven, og hvordan vi aftaler pris og omfang for dit malerarbejde på Sjælland."
/>

<meta property="og:type" content="website" />

<meta property="og:url" content="https://manmaler.dk/om-os" />

<meta property="og:image" content="https://manmaler.dk/og-about.jpg" />

{/* Twitter */}

<meta name="twitter:card" content="summary_large_image" />

<meta name="twitter:title" content="Om MAN MALER – mød Ion og Victoria fra Hedehusene" />

<meta
name="twitter:description"
content="Mød Ion og Victoria bag MAN MALER. Læs, hvem der planlægger opgaven, og hvordan vi aftaler pris og omfang for dit malerarbejde på Sjælland."
/>

</Helmet>
      {/* HERO */}
      <section className="relative py-28 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 gradient-warm" />

        <div className="relative max-w-4xl mx-auto">
          <AnimatedSection>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
              {lang === "da" ? "Mød Ion og Victoria fra MAN MALER" : t("about.title")}
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {lang === "da" ? "Vi driver MAN Maler ApS fra Hedehusene og arbejder hos private og virksomheder i København og på resten af Sjælland. Hos os begynder en opgave med en samtale om, hvad du vil have lavet." : t("about.subtitle")}
            </p>
            {lang === "da" && <Link className="inline-block mt-6 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-cta-hover" to="/kontakt">Fortæl os om din opgave</Link>}
          </AnimatedSection>
        </div>
      </section>

{/* STORY + IMAGE */}
<section className="py-28 px-6 bg-card">
  <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">

    {/* TEXT */}
    <AnimatedSection>
      <div className="max-w-3xl">

        <h2 className="text-3xl md:text-4xl font-display font-semibold mb-6 text-card-foreground">
          {t("about.story.title")}
        </h2>

        <div className="space-y-4 text-muted-foreground leading-normal text-lg">
          {lang === "da" && <h3 className="text-xl font-semibold text-foreground">Ion har ansvaret for malerarbejdet</h3>}
          <p>{t("about.story.p1")}</p>
          {lang === "da" && <h3 className="text-xl font-semibold text-foreground">Victoria står for den daglige drift og kundekontakt</h3>}
          <p>{t("about.story.p2")}</p>
          {lang === "da" && <h3 className="text-xl font-semibold text-foreground">Det aftaler vi med dig</h3>}
          <p>{t("about.story.p3")}</p>
        </div>

{/* Highlights */}
<div className="mt-8 pt-6 border-t border-border grid sm:grid-cols-2 md:grid-cols-3 gap-4">
  {highlights.map((text) => (
    <div
      key={text}
      className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-warm-surface text-sm font-medium text-foreground shadow-sm"
    >
      <CheckCircle size={18} className="text-primary" />
      {text}
    </div>
  ))}
</div>

      </div>
    </AnimatedSection>

    {/* IMAGE */}
    <AnimatedSection delay={0.2}>
      <div className="flex justify-center md:justify-end">

        <div className="flex flex-col items-center">

          <div className="relative w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl">
            <img
              src={foundersImg}
              alt="Victoria og Ion – Grundlæggere"
              loading="lazy"
              className="w-full h-auto object-cover"
            />
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            Victoria & Ion — Grundlæggere
          </p>

        </div>

      </div>
    </AnimatedSection>

  </div>
</section>

{/* VALUES */}
<section className="relative py-28 px-6 gradient-warm">
  <div className="max-w-6xl mx-auto">
    <AnimatedSection>
      <h2 className="text-3xl md:text-4xl font-display font-semibold text-center mb-16 text-foreground">
        {t("about.values.title")}
      </h2>
    </AnimatedSection>

    <div className="grid md:grid-cols-3 gap-10 items-stretch">
      {(["1", "2", "3"] as const).map((i, idx) => (
        <AnimatedSection key={i} delay={idx * 0.1}>
          <div className="bg-card p-10 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center border border-border h-full flex flex-col">

            <div className="w-14 h-14 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
              {i}
            </div>

            <h3 className="font-semibold text-lg mb-4 text-card-foreground">
              {t(`about.values.${i}.title`)}
            </h3>

            <p className="text-muted-foreground text-sm leading-relaxed flex-grow">
              {t(`about.values.${i}.desc`)}
            </p>

          </div>
        </AnimatedSection>
      ))}
    </div>
  </div>
</section>
{/* WORK GALLERY */}
<section className="py-20 px-6 bg-white">
  <div className="max-w-6xl mx-auto">

    <AnimatedSection>
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-display font-semibold mb-4 text-foreground">
          {t("about.gallery.title")}
        </h2>

        <p className="text-muted-foreground max-w-2xl mx-auto">
          {t("about.gallery.desc")}
        </p>
      </div>
    </AnimatedSection>

    <AnimatedSection delay={0.2}>
      <div className="grid md:grid-cols-3 gap-6">

        {[ab1, ab2, ab3].map((img, i) => (
          <div
            key={i}
            className="rounded-2xl overflow-hidden shadow-lg group hover:-translate-y-1 transition-all duration-300"
          >
            <img
              src={img}
              alt={["Maler spartler væg i en entré", "Maler glitter væg ved stuklister", "Maler glitter væg med glittebrætte"][i]}
              loading="lazy"
              className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700"
            />
          </div>
        ))}

      </div>
    </AnimatedSection>

  </div>
</section>
{/* COVERAGE AREA */}
<section className="relative py-28 px-6 gradient-warm">
  <div className="max-w-5xl mx-auto">
    <AnimatedSection>
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-display font-semibold mb-6 text-foreground">
          {t("about.area.title")}
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl mx-auto">
          {t("about.area.desc")}
        </p>
      </div>
    </AnimatedSection>

    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
      {coverageCities.map((city, i) => (
        <AnimatedSection key={city} delay={i * 0.05}>
          {cityLinks[city] ? (
            <Link
              to={cityLinks[city]}
              className="flex items-center gap-2 p-4 rounded-xl bg-white/70 backdrop-blur-sm hover:bg-white transition text-sm font-medium text-foreground shadow-sm"
            >
              <MapPin size={16} className="text-primary flex-shrink-0" />
              {city}
            </Link>
          ) : (
            <div className="flex items-center gap-2 p-4 rounded-xl bg-white/70 backdrop-blur-sm hover:bg-white transition text-sm font-medium text-foreground shadow-sm">
              <MapPin size={16} className="text-primary flex-shrink-0" />
              {city}
            </div>
          )}
        </AnimatedSection>
      ))}
    </div>

    <AnimatedSection delay={0.5}>
      <p className="text-center mt-6 text-muted-foreground text-sm italic">
        + resten af Sjælland
      </p>
    </AnimatedSection>
  </div>
</section>

      <ExploreLinks />

      {lang === "da" && (
      <section className="py-14 px-6 bg-warm-surface">
        <div className="max-w-5xl mx-auto">
          <div className="grid gap-8 md:grid-cols-1">
            <div>
              <h2 className="font-display font-semibold mb-3 text-xl">Hvordan kontakter jeg jer?</h2>
              <p className="leading-relaxed text-muted-foreground">Ring på 71 31 64 99, eller send en kort beskrivelse og billeder til info@manmaler.dk.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1 mt-5 ">
              <Link to="/referencer" className="py-2 font-medium text-primary hover:underline">Se vores arbejde →</Link>
              <Link to="/maler-hedehusene" className="py-2 font-medium text-primary hover:underline">Maler i Hedehusene →</Link>
              <Link to="/ydelser" className="py-2 font-medium text-primary hover:underline">Se vores ydelser →</Link>
            </div>
        </div>
      </section>
      )}

      {/* CTA */}
      <section className="relative py-28 px-6 overflow-hidden bg-primary">

        <AnimatedSection>
          <div className="relative max-w-4xl mx-auto text-center">

            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-primary-foreground">
              {t("cta.title")}
            </h2>

            <p className="text-lg mb-10 text-primary-foreground/90">
              {t("cta.subtitle")}
            </p>

            <Link
              to="/kontakt"
              className="inline-block bg-primary-foreground text-primary px-10 py-4 rounded-lg font-semibold text-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              {t("cta.button")}
            </Link>

          </div>
        </AnimatedSection>

      </section>
    </>
  );
}
