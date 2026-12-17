import { featuredAlt } from "@/lib/projectPhotos";
import { Link } from "react-router-dom";
import { useI18n } from "@/lib/i18n";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Paintbrush, Building2, Home, Star, Shield, HandCoins, Handshake,Layers, Wrench, Hammer} from "lucide-react";

import heroImg from "@/assets/hero-bg.webp";
import project1 from "@/assets/projects/proj53.webp";
import project2 from "@/assets/projects/p5.webp";
import project3 from "@/assets/projects/proj36.webp";

import video1 from "@/assets/projects/video1.mp4";
import video2 from "@/assets/projects/video3.mp4";
import video3 from "@/assets/projects/video5.mp4";
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { painterIn, b2bPath, CITIES } from "@/lib/cities";
import { PRICE_PATH, PRICES } from "@/lib/prices";
import { langPath } from "@/lib/enRoutes";


export default function Index() {
  const { t, lang } = useI18n();

const services = [
  {
    icon: Paintbrush,
    href: langPath("/ydelser/indendoers-maling", lang),
    title: t("services.home.painting.title"),
    desc: t("services.home.painting.desc")
  },
  {
    icon: Wrench,
    href: langPath("/ydelser/renovering", lang),
    title: t("services.home.renovation.title"),
    desc: t("services.home.renovation.desc")
  },
  {
    icon: Hammer,
    href: langPath("/ydelser/erhvervsmaling", lang),
    title: t("services.home.commercial.title"),
    desc: t("services.home.commercial.desc")
  }
];

  const projects = [
    { img: project1, key: "1" as const },
    { img: project2, key: "2" as const },
    { img: project3, key: "3" as const },
  ];

  const whyUs = [
    { icon: Star, key: "experience" as const },
    { icon: Shield, key: "quality" as const },
    { icon: HandCoins, key: "pricing" as const },
    { icon: Handshake, key: "reliable" as const },
  ];
const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const count = projects.length;
  const nextImage = () => setSelectedIndex((i) => i === null ? null : (i + 1) % count);
  const prevImage = () => setSelectedIndex((i) => i === null ? null : (i + count - 1) % count);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") setSelectedIndex((selectedIndex + 1) % count);
      if (event.key === "ArrowLeft") setSelectedIndex((selectedIndex + count - 1) % count);
      if (event.key === "Escape") setSelectedIndex(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, count]);
return (
  <>
    <Helmet>
      <title>Malerfirma og renovering i Storkøbenhavn | MAN MALER</title>

      <meta
        name="description"
        content="Vi renoverer lejligheder og huse og maler for private og erhverv i Storkøbenhavn og på Sjælland. Få ét tilbud på gipsvægge, gulve, døre og maling."
      />

      <meta
        name="keywords"
        content="maler københavn, maler sjælland, maler ballerup, maler roskilde, facademaling, indendørs maling"
      />

      <meta name="robots" content="index, follow" />
      <link rel="canonical" href="https://manmaler.dk/" />

      <meta property="og:title" content="Malerfirma og renovering i Storkøbenhavn | MAN MALER" />
      <meta
        property="og:description"
        content="Vi renoverer lejligheder og huse og maler for private og erhverv i Storkøbenhavn og på Sjælland. Få ét tilbud på gipsvægge, gulve, døre og maling."
      />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://manmaler.dk/" />
      <meta property="og:image" content="https://manmaler.dk/og-home.jpg" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Malerfirma og renovering i Storkøbenhavn | MAN MALER" />
      <meta
        name="twitter:description"
        content="Vi renoverer lejligheder og huse og maler for private og erhverv i Storkøbenhavn og på Sjælland. Få ét tilbud på gipsvægge, gulve, døre og maling."
      />
      <meta name="twitter:image" content="https://manmaler.dk/og-home.jpg" />
    </Helmet>

    <div className="flex flex-col">
      {/* HERO */}
      <section className="relative min-h-[70vh] py-24 sm:py-16 flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0">
<img
  src={heroImg}
  alt=""
  loading="eager"
  {...{ fetchpriority: "high" }}
  className="w-full h-full object-cover"
/>
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/70" />
        </div>

        <div className="relative z-10 max-w-3xl px-6">
          <motion.h1
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-5xl md:text-6xl font-sans [overflow-wrap:anywhere] font-bold tracking-tight mb-6 leading-tight text-primary-foreground"
          >
            {lang === "da" ? "Malerarbejde og renovering i Storkøbenhavn og på Sjælland" : "Painting and renovation in Greater Copenhagen and across Zealand"}
          </motion.h1>

          <motion.p
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-10 text-primary-foreground font-sans"
          >
            <span className="block text-lg md:text-xl leading-relaxed">
              {lang === "da"
                ? "Skal du have malet et enkelt rum eller renoveret hele boligen? Vi bygger skillevægge, lægger gulve, monterer døre og maler. Vi kører fra Hedehusene til private og virksomheder."
                : "From painting a single room to renovating an entire home, we can include partitions, flooring, doors and painting in one quote. Based in Hedehusene, we work with homeowners and businesses."}
            </span>
          </motion.p>

          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link
              to="/kontakt"
              className="bg-primary hover:bg-cta-hover text-primary-foreground px-8 py-3.5 rounded-lg font-semibold transition-all hover:scale-105 hover:shadow-lg"
            >
              {lang === "da" ? "Få et skriftligt tilbud" : t("hero.cta")}
            </Link>
            <Link
              to={langPath(PRICE_PATH, lang)}
              className="border-2 border-primary-foreground/80 text-primary-foreground px-8 py-3.5 rounded-lg font-semibold hover:bg-primary-foreground/10 transition-all"
            >
              {lang === "da" ? "Se malerpriser" : "See painting prices"}
            </Link>
          </motion.div>
          <Link to={langPath("/ydelser/renovering", lang)} className="mt-4 inline-block py-2 font-semibold text-primary-foreground underline underline-offset-4">
            {lang === "da" ? "Se, hvad en renovering kan omfatte →" : "Explore home renovation services →"}
          </Link>
        </div>
      </section>

{/* SERVICES */}
<section className="relative px-6 pt-16 pb-24 gradient-warm">
  <div className="max-w-6xl mx-auto z-20 relative">
    <AnimatedSection>
      <div className="bg-card rounded-2xl shadow-xl p-5 md:p-14">
        <h2 className="text-3xl font-display font-semibold text-center mb-12 text-card-foreground">
          {lang === "da" ? "Hvad vil du have hjælp til?" : t("services.title")}
        </h2>

<div className="grid md:grid-cols-3 gap-8 items-stretch">
  {services.map((service, i) => {
    const Icon = service.icon;

    return (
      <AnimatedSection key={i} delay={i * 0.1}>
        <div className="p-5 rounded-xl border border-border hover:-translate-y-2 hover:shadow-lg transition-all duration-300 group h-full flex flex-col">

          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition">
            <Icon className="text-primary" size={24} />
          </div>

          <h3 className="font-semibold mb-3 text-lg text-card-foreground">
            <Link to={service.href} className="hover:underline">{service.title} →</Link>
          </h3>

          <p className="text-muted-foreground flex-grow">
            {service.desc}
          </p>

        </div>
      </AnimatedSection>
    );
  })}
</div>

        {lang === "da" && <div className="flex flex-wrap gap-x-6 gap-y-1 mt-5 justify-center">
              <Link to="/maler-koebenhavn" className="py-2 font-medium text-primary hover:underline">Maler i København →</Link>
              <Link to="/ydelser/indendoers-maling#lejlighed" className="py-2 font-medium text-primary hover:underline">Maling af lejlighed →</Link>
              <Link to="/ydelser/maling-ved-fraflytning" className="py-2 font-medium text-primary hover:underline">Maling ved fraflytning →</Link>
              <Link to="/ydelser" className="py-2 font-medium text-primary hover:underline">Alle ydelser →</Link>
            </div>}
      </div>
    </AnimatedSection>
  </div>
</section>

{/* PRICES */}
<section className="py-20 px-6 bg-background">
  <div className="max-w-5xl mx-auto">
    <AnimatedSection>
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-display font-semibold mb-4 text-foreground">
          {lang === "en" ? "Our prices" : "Priser på malerarbejde"}
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          {lang === "en"
            ? "A few of our most common jobs. Prices in DKK including 25% VAT, and indicative until we have seen the job."
            : "Her er nogle af vores mest almindelige opgaver. Priserne er i kroner inkl. 25 % moms og vejledende, indtil vi har set opgaven."}
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[PRICES[0], PRICES[1], PRICES[2], PRICES[11]].map((row, i) => {
          const item = lang === "en" ? row.en : row;
          const work = i === 3 ? (lang === "en" ? "Complete wall finish" : "Komplet finish af vægge") : item.work;
          const price = item.unit;
          return (
          <div key={work} className="p-4 rounded-xl bg-warm-surface border border-border text-center">
            <p className="text-sm text-muted-foreground mb-2">{work}</p>
            <p className="text-lg font-semibold text-foreground">{price}</p>
          </div>
          );
        })}
      </div>
      <div className="text-center">
        <Link to={langPath(PRICE_PATH, lang)} className="inline-block py-2 text-primary font-medium hover:underline">
          {lang === "en" ? "See all prices →" : "Se alle priser og regneeksempel →"}
        </Link>
      </div>
    </AnimatedSection>
  </div>
</section>

{/* PROJECTS */}
<section className="py-24 px-6 bg-background">
  <div className="max-w-6xl mx-auto">

    <AnimatedSection>
      <h2 className="text-3xl font-display font-semibold text-center mb-12 text-foreground">
        {t("projects.title")}
      </h2>
    </AnimatedSection>

    <div className="grid md:grid-cols-3 gap-6">

      {projects.map((p, index) => (
        <AnimatedSection key={p.key} delay={index * 0.1}>

          <div className="rounded-xl overflow-hidden shadow-md group border border-border bg-card h-full flex flex-col">

            {/* IMAGE */}
            <div className="relative w-full h-64 overflow-hidden">
              <img
                src={p.img}
                alt={lang === "da" ? featuredAlt[index] : t(`projects.${p.key}.title`)}
                loading="lazy"
                onClick={() => setSelectedIndex(index)}
                className="w-full h-full object-cover cursor-pointer group-hover:scale-110 transition-transform duration-700"
              />
            </div>

            {/* CONTENT */}
            <div className="p-5 flex flex-col flex-grow min-h-[130px]">

              <h3 className="font-display font-semibold text-lg mb-1 text-card-foreground">
                {t(`projects.${p.key}.title`)}
              </h3>

              <p className="text-muted-foreground text-sm flex-grow">
                {t(`projects.${p.key}.desc`)}
              </p>

            </div>

          </div>

        </AnimatedSection>
      ))}

    </div>
    <div className="text-center mt-8">
      <Link to="/referencer" className="inline-block py-2 text-primary font-medium hover:underline">
        {lang === "da" ? "Se flere maleropgaver →" : "More projects →"}
      </Link>
    </div>
  </div>
</section>

{/* IMAGE MODAL */}
{selectedIndex !== null && (
  <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">

    {/* Close */}
    <button
      className="absolute top-6 right-8 text-white text-4xl"
      onClick={() => setSelectedIndex(null)}
    >
      ✕
    </button>

    {/* Previous */}
    <button
      className="absolute left-6 text-white text-5xl"
      onClick={prevImage}
    >
      ‹
    </button>

    {/* Image */}
    <img
      src={projects[selectedIndex].img}
      alt={featuredAlt[selectedIndex]}
      loading="lazy"
      className="max-h-[90vh] max-w-[90vw] rounded-lg shadow-xl"
    />

    {/* Next */}
    <button
      className="absolute right-6 text-white text-5xl"
      onClick={nextImage}
    >
      ›
    </button>

  </div>
)}

      {/* B2B */}
      <section id="b2b" className="scroll-mt-20 px-6 py-12 bg-card border-y border-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center gap-8 md:gap-12">
          <div className="flex-1">
            <span className="inline-block mb-3 px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-semibold">
              {t("b2b.tag")}
            </span>
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-3 text-card-foreground">
              {t("b2b.title")}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4 max-w-2xl">{t("b2b.text")}</p>
            <ul className="flex flex-wrap gap-2">
              {t("b2b.chips").split("|").map((chip) => (
                <li
                  key={chip}
                  className="px-3 py-1 rounded-full bg-warm-surface border border-border text-sm text-foreground"
                >
                  {chip}
                </li>
              ))}
            </ul>
          </div>
          <Link
            to={b2bPath(lang)}
            className="inline-block self-start md:self-center bg-primary text-primary-foreground px-8 py-3.5 rounded-lg font-semibold hover:bg-cta-hover transition-all hover:scale-105 hover:shadow-lg"
          >
            {t("b2b.cta")} →
          </Link>
        </div>
      </section>

      {/* VIDEOS */}
      <section className="py-24 px-6 gradient-warm">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-display font-semibold mb-4 text-foreground">
                {t("videos.title")}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t("videos.subtitle")}
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
                      
                        { src: video1, key: "1" as const },
                        { src: video2, key: "2" as const },
                        { src: video3, key: "3" as const },
            ]
            .map((video, index) => (
              <AnimatedSection key={video.key} delay={index * 0.15}>
                <div className="rounded-2xl overflow-hidden shadow-lg border border-border bg-card group">
                  <div className="relative aspect-[9/16] bg-muted">
<video
  src={video.src}
  className="w-full h-full object-cover"
  controls
  preload="metadata"
  playsInline
  muted
/>
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-display font-semibold text-lg text-card-foreground">
                      {t(`videos.${video.key}.title`)}
                    </h3>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>


{/* WHY US */}
<section className="py-24 px-6 bg-card">
  <div className="max-w-6xl mx-auto">
    <AnimatedSection>
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-display font-semibold mb-4 text-card-foreground">
          {t("why.title")}
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          {t("why.subtitle")}
        </p>
      </div>
    </AnimatedSection>

    <div className="grid md:grid-cols-4 gap-8 items-stretch">
      {whyUs.map((item, i) => {
        const Icon = item.icon;

        return (
          <AnimatedSection key={item.key} delay={i * 0.1}>
            <div className="text-center p-8 rounded-2xl bg-warm-surface hover:shadow-lg hover:-translate-y-1 transition-all duration-300 h-full flex flex-col">

              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                <Icon className="text-primary" size={26} />
              </div>

              <h3 className="font-semibold mb-3 text-lg text-foreground">
                {t(`why.${item.key}.title`)}
              </h3>

              <p className="text-muted-foreground text-sm flex-grow">
                {t(`why.${item.key}.desc`)}
              </p>

            </div>
          </AnimatedSection>
        );
      })}
    </div>
  </div>
</section>

{/* TESTIMONIALS */}
<section className="py-24 px-6 gradient-warm">
  <div className="max-w-5xl mx-auto text-center">
    <AnimatedSection>
      <h2 className="text-3xl font-display font-semibold mb-12 text-foreground">
        {t("testimonials.title")}
      </h2>
    </AnimatedSection>

    <div className="grid md:grid-cols-2 gap-8 items-stretch">
      {(["1", "2"] as const).map((i) => (
        <AnimatedSection key={i} delay={Number(i) * 0.1}>
          <div className="bg-card p-8 rounded-2xl shadow-sm border border-border h-full flex flex-col">
            
            {/* Stars */}
            <div className="flex gap-1 mb-4 justify-center">
              {[...Array(5)].map((_, s) => (
                <Star key={s} size={16} className="text-primary fill-primary" />
              ))}
            </div>

            {/* Text */}
            <p className="italic mb-6 text-foreground leading-relaxed flex-grow">
              "{t(`testimonials.${i}.text`)}"
            </p>

            {/* Author */}
            <p className="font-semibold text-primary mt-auto">
              — {t(`testimonials.${i}.author`)}
            </p>

          </div>
        </AnimatedSection>
      ))}
    </div>
  </div>
</section>
{/* SEO SERVICES SECTION */}
<section className="py-24 px-6 bg-background border-t border-border">
  <div className="max-w-6xl mx-auto">

    {/* TITLE + AREA TEXT */}
    <AnimatedSection>
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-display font-semibold mb-4 text-foreground">
          {lang === "da" ? <Link to="/om-os" className="hover:underline">Mød Ion og Victoria</Link> : t("seo.serviceAreas.title")}
        </h2>

        <p className="text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          {lang === "da" ? "Ion har ansvaret for malerarbejdet, og Victoria står for den daglige drift og kundekontakt. Vi aftaler med dig, hvad der skal laves, og hvornår rummene skal være klar." : t("seo.serviceAreas.text")}
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-6">
          <Link to="/maler-koebenhavn" className="inline-block py-1 text-primary font-medium hover:underline">
            Maler i København
          </Link>
          <Link to="/maler-roskilde" className="inline-block py-1 text-primary font-medium hover:underline">
            Maler i Roskilde
          </Link>
          <Link to="/omraader" className="inline-block py-1 text-primary font-medium hover:underline">
            Se alle vores områder →
          </Link>
        </div>
      </div>
    </AnimatedSection>

    {/* SERVICES TITLE */}
    <AnimatedSection>
      <h3 className="text-2xl font-semibold text-center mb-10 text-foreground">
        {t("seo.services.title")}
      </h3>
    </AnimatedSection>

    {/* SERVICES GRID */}
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

      {/* INTERIOR */}
      <AnimatedSection delay={0.05}>
        <div className="p-6 rounded-xl border border-border bg-card hover:-translate-y-1 hover:shadow-lg transition-all duration-300 h-full flex flex-col">

          <div className="flex items-center gap-3 mb-4">
            <Paintbrush className="text-primary" size={22} />
            <h4 className="font-semibold text-lg text-card-foreground">
              {t("seo.services.interiorTitle")}
            </h4>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed flex-grow">
            {t("seo.services.interior")}
          </p>

          <Link to="/ydelser/indendoers-maling" className="mt-4 self-start py-1.5 text-sm font-medium text-primary hover:underline">
            {t("seo.services.interiorTitle")} →
          </Link>

        </div>
      </AnimatedSection>

      {/* EXTERIOR */}
      <AnimatedSection delay={0.1}>
        <div className="p-6 rounded-xl border border-border bg-card hover:-translate-y-1 hover:shadow-lg transition-all duration-300 h-full flex flex-col">

          <div className="flex items-center gap-3 mb-4">
            <Home className="text-primary" size={22} />
            <h4 className="font-semibold text-lg text-card-foreground">
              {t("seo.services.exteriorTitle")}
            </h4>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed flex-grow">
            {t("seo.services.exterior")}
          </p>

          <Link to="/ydelser/facademaling" className="mt-4 self-start py-1.5 text-sm font-medium text-primary hover:underline">
            {t("seo.services.exteriorTitle")} →
          </Link>

        </div>
      </AnimatedSection>

      {/* RENOVATION */}
      <AnimatedSection delay={0.15}>
        <div className="p-6 rounded-xl border border-border bg-card hover:-translate-y-1 hover:shadow-lg transition-all duration-300 h-full flex flex-col">

          <div className="flex items-center gap-3 mb-4">
            <Wrench className="text-primary" size={22} />
            <h4 className="font-semibold text-lg text-card-foreground">
              {t("seo.services.renovationTitle")}
            </h4>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed flex-grow">
            {t("seo.services.renovation")}
          </p>

          <Link to={langPath("/ydelser/renovering", lang)} className="mt-4 self-start py-1.5 text-sm font-medium text-primary hover:underline">
            {t("seo.services.renovationTitle")} →
          </Link>

        </div>
      </AnimatedSection>

      {/* COMMERCIAL */}
      <AnimatedSection delay={0.2}>
        <div className="p-6 rounded-xl border border-border bg-card hover:-translate-y-1 hover:shadow-lg transition-all duration-300 h-full flex flex-col">

          <div className="flex items-center gap-3 mb-4">
            <Building2 className="text-primary" size={22} />
            <h4 className="font-semibold text-lg text-card-foreground">
              {t("seo.services.commercialTitle")}
            </h4>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed flex-grow">
            {t("seo.services.commercial")}
          </p>

          <Link to="/ydelser/erhvervsmaling" className="mt-4 self-start py-1.5 text-sm font-medium text-primary hover:underline">
            {t("seo.services.commercialTitle")} →
          </Link>

        </div>
      </AnimatedSection>

    </div>

  </div>
</section>
      {/* AREAS */}
      <section className="py-20 px-6 bg-background">
        <div className="max-w-5xl mx-auto">
          <AnimatedSection>
            <h2 className="text-3xl font-display font-semibold text-center mb-4 text-foreground">
              {t("home.areas.title")}
            </h2>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-10">
              {t("home.areas.intro")}
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {CITIES.map((city) => (
                <Link
                  key={city.path}
                  to={city.path}
                  className="px-4 py-2 rounded-full bg-warm-surface hover:bg-warm-surface-hover transition text-sm font-medium text-foreground border border-border"
                >
                  {painterIn(city.name)}
                </Link>
              ))}
            </div>
            <div className="text-center">
              <Link to="/ofte-stillede-spoergsmaal" className="inline-block py-1 text-primary font-medium hover:underline">
                {t("home.areas.faq")} →
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-6 bg-primary">
        <AnimatedSection>
          <div className="max-w-4xl mx-auto text-center">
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
    </div>
  </>
);
}
