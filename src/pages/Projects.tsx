import { featuredAlt, galleryAlt } from "@/lib/projectPhotos";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useI18n } from "@/lib/i18n";
import AnimatedSection from "@/components/AnimatedSection";


/* Featured images */
import proj53 from "@/assets/projects/proj53.webp";
import proj5 from "@/assets/projects/p5.webp";
import proj9 from "@/assets/projects/proj36.webp";
import proj14 from "@/assets/projects/proj51.webp";
import proj21 from "@/assets/projects/pic16.webp";
import proj33 from "@/assets/projects/pic6.webp";

import video1 from "@/assets/projects/video1.mp4";
import video2 from "@/assets/projects/video4.mp4";
import video3 from "@/assets/projects/video3.mp4";
import video4 from "@/assets/projects/video5.mp4";
import video5 from "@/assets/projects/video6.mp4";
import video6 from "@/assets/projects/video2.mp4";
import { Helmet } from "react-helmet-async";

import ExploreLinks from "@/components/ExploreLinks";
export default function Projects() {
  const { t, lang } = useI18n();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  /* Featured projects */
  const featuredProjects = [
    { img: proj53, key: "1" as const },
    { img: proj5, key: "2" as const },
    { img: proj9, key: "3" as const },
    { img: proj14, key: "4" as const },
    { img: proj21, key: "5" as const },
    { img: proj33, key: "6" as const }
  ];

  const videos = [
  { src: video1, key: "1" as const },
  { src: video2, key: "2" as const },
  { src: video3, key: "3" as const },
  { src: video4, key: "4" as const },
  { src: video5, key: "5" as const },
  { src: video6, key: "6" as const }
];

  const galleryImages = Object.entries(
    import.meta.glob<string>("@/assets/projects/*.webp", { eager: true, import: "default" })
  ).flatMap(([path, img]) => {
    const name = path.split("/").pop()?.replace(/\.webp$/, "") ?? "";
    const alt = galleryAlt[name];
    return alt ? [{ img, alt }] : [];
  });

  const modalImages = [
    ...featuredProjects.map((p, index) => ({ img: p.img, alt: featuredAlt[index] })),
    ...galleryImages,
  ];

  const count = modalImages.length;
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

<title>Se maleropgaver i København og på Sjælland – MAN MALER</title>

<meta
name="description"
content="Se, hvordan vi arbejder med vægge, lofter og træværk. Find en opgave, der ligner din, og send et billede af det rum, du vil have malet."
/>

<meta
name="keywords"
content="maler projekter, maler referencer, maler arbejde københavn, facademaling projekter, indendørs maling før efter, maler sjælland"
/>

<meta name="robots" content="index, follow" />

<link rel="canonical" href="https://manmaler.dk/referencer" />

{/* OpenGraph */}

<meta property="og:title" content="Se maleropgaver i København og på Sjælland – MAN MALER" />

<meta
property="og:description"
content="Se, hvordan vi arbejder med vægge, lofter og træværk. Find en opgave, der ligner din, og send et billede af det rum, du vil have malet."
/>

<meta property="og:type" content="website" />

<meta property="og:url" content="https://manmaler.dk/referencer" />

<meta property="og:image" content="https://manmaler.dk/og-projects.jpg" />

{/* Twitter */}

<meta name="twitter:card" content="summary_large_image" />

<meta name="twitter:title" content="Se maleropgaver i København og på Sjælland – MAN MALER" />

<meta
name="twitter:description"
content="Se, hvordan vi arbejder med vægge, lofter og træværk. Find en opgave, der ligner din, og send et billede af det rum, du vil have malet."
/>

</Helmet>
    <div>
      {/* HERO */}
      <section className="relative py-16 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 gradient-warm" />

        <div className="relative max-w-4xl mx-auto">
          <AnimatedSection>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
              {lang === "da" ? "Se vores malerarbejde i boliger og erhvervslokaler" : t("projects.title")}
            </h1>

            <p className="text-lg text-muted-foreground">
              {lang === "da" ? "På et billede af et færdigt rum kan det være svært at se, hvad der lå bag. Her kan du se, hvordan vi gør klar, og hvilke detaljer vi arbejder med undervejs." : t("projects.subtitle")}
            </p>
          </AnimatedSection>
        </div>
      </section>

      <h2 className="sr-only">{lang === "da" ? "Udvalgte projekter" : "Featured projects"}</h2>
      {/* FEATURED PROJECTS */}
      <section className="py-24 px-6 bg-card">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 items-stretch">

          {featuredProjects.map((project, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>

              <div className="rounded-xl overflow-hidden shadow-md group border border-border bg-card h-full flex flex-col">

                {/* IMAGE */}
                <div className="relative w-full h-64 overflow-hidden flex-shrink-0">
                  <img
                    src={project.img}
                    alt={featuredAlt[i]}
                    loading="lazy"
                    onClick={() => setSelectedIndex(i)}
                    className="w-full h-full object-cover cursor-pointer group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-5 flex flex-col flex-grow min-h-[130px]">

<h3 className="font-display font-semibold text-lg text-card-foreground mb-1">
  {t(`projects.${project.key}.title`)}
</h3>

<p className="text-muted-foreground text-sm flex-grow">
  {t(`projects.${project.key}.desc`)}
</p>

                </div>

              </div>

            </AnimatedSection>
          ))}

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
            {videos.map((video, index) => (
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

      {/* Gallery */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-3xl font-display font-bold mb-12 text-center">
            {lang === "da" ? "Alle projekter" : "All projects"}
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {galleryImages.map(({ img, alt }, i) => (
              <div
                key={i}
                className="rounded-lg overflow-hidden cursor-pointer group"
                onClick={() => setSelectedIndex(i + featuredProjects.length)}
              >
                <img
                  src={img}
                  alt={alt}
                  loading="lazy"
                  className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Modal Viewer */}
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
            src={modalImages[selectedIndex].img}
            alt={modalImages[selectedIndex].alt}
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

      <ExploreLinks />

      {lang === "da" && (
      <section className="py-14 px-6 bg-warm-surface">
        <div className="max-w-5xl mx-auto">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="font-display font-semibold mb-3 text-xl">Ligner en af opgaverne din?</h2>
              <p className="leading-relaxed text-muted-foreground">Skriv gerne, hvilken opgave du har kigget på, og hvad du vil have gjort anderledes hjemme hos dig. Send et oversigtsbillede og et nærbillede af det, vi skal se på.</p>
            </div>
            <div>
              <h2 className="font-display font-semibold mb-3 text-xl">Kan jeg få samme pris som på en lignende opgave?</h2>
              <p className="leading-relaxed text-muted-foreground">Vi ser på mål, underlag og adgang hos dig, før vi giver en pris. To rum, der ser ens ud på billeder, kan kræve forskelligt forarbejde.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1 mt-5 ">
              <Link to="/ydelser/indendoers-maling#lejlighed" className="py-2 font-medium text-primary hover:underline">Maling af lejlighed →</Link>
              <Link to="/maler-koebenhavn" className="py-2 font-medium text-primary hover:underline">Maler i København →</Link>
              <Link to="/priser" className="py-2 font-medium text-primary hover:underline">Sådan læser du priserne →</Link>
            </div>
        </div>
      </section>
      )}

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
              className="inline-block bg-primary-foreground text-primary px-10 py-4 rounded-lg font-semibold text-lg hover:scale-105 transition"
            >
              {lang === "da" ? "Vis os dit projekt" : t("cta.button")}
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </div>
  </>
);
}
