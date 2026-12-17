import { Link } from "react-router-dom";
import { useI18n } from "@/lib/i18n";
import AnimatedSection from "@/components/AnimatedSection";
import { CheckCircle, Paintbrush, Wrench, Layers, Hammer } from "lucide-react";
import interiorImg from "@/assets/interior.webp";
import exteriorImg from "@/assets/exterior.webp";
import renovationImg from "@/assets/renovation.webp";
import commercialImg from "@/assets/commercial.webp";
import { Helmet } from "react-helmet-async";

const categoryIntros = [
  "Vælg indvendig maling, hvis det gælder vægge, lofter eller træværk. Skal du flytte, kan du også se, hvad vi skal bruge for at planlægge arbejdet før indflytning eller aflevering.",
  "Vis os gerne både hele huset og de områder, hvor malingen skaller. Så kan vi afklare underlag, højde og adgang.",
  "Mærker efter hylder og små huller kræver ofte mindre reparationer. Ved ujævne vægge eller gammelt tapet kan vi vurdere, om spartling og glasfilt er relevant.",
  "Vi maler blandt andet kontorer, butikker og fællesarealer. Beskriv de tider, hvor lokalerne er i brug, så vi kan planlægge opgaven med jer.",
];

export default function Services() {
  const { t, lang } = useI18n();

  const categories: { icon: typeof Paintbrush; key: string; items: number; image: string; href?: string; linkText?: string }[] = [
    { icon: Paintbrush, key: "category1", items: 8, image: interiorImg, href: "/ydelser/indendoers-maling", linkText: "Læs mere om indvendig maling" },
    { icon: Layers, key: "category2", items: 7, image: exteriorImg, href: "/ydelser/facademaling", linkText: "Læs mere om facademaling" },
    { icon: Wrench, key: "category3", items: 7, image: renovationImg, href: "/ydelser/renovering", linkText: "Læs mere om renovering" },
    { icon: Hammer, key: "category4", items: 6, image: commercialImg, href: "/ydelser/erhvervsmaling", linkText: "Læs mere om erhvervsmaling" },
  ];

  return (
    <>
<Helmet>

<title>Renovering og malerarbejde i København | MAN MALER</title>

<meta
name="description"
content="Se vores ydelser inden for renovering og maling. Få ét tilbud på nye rum, gulve, køkken, bad og malerarbejde i din lejlighed eller dit hus på Sjælland."
/>

<meta
name="keywords"
content="maler ydelser, indendørs maling, udendørs maling, facademaling, erhvervsmaling, maler københavn, maler sjælland, renovering"
/>

<meta name="robots" content="index, follow" />

<link rel="canonical" href="https://manmaler.dk/ydelser" />

{/* OpenGraph */}

<meta property="og:title" content="Renovering og malerarbejde i København | MAN MALER" />

<meta
property="og:description"
content="Se vores ydelser inden for renovering og maling. Få ét tilbud på nye rum, gulve, køkken, bad og malerarbejde i din lejlighed eller dit hus på Sjælland."
/>

<meta property="og:type" content="website" />

<meta property="og:url" content="https://manmaler.dk/ydelser" />

<meta property="og:image" content="https://manmaler.dk/og-image.jpg" />

{/* Twitter */}

<meta name="twitter:card" content="summary_large_image" />

<meta name="twitter:title" content="Renovering og malerarbejde i København | MAN MALER" />

<meta
name="twitter:description"
content="Se vores ydelser inden for renovering og maling. Få ét tilbud på nye rum, gulve, køkken, bad og malerarbejde i din lejlighed eller dit hus på Sjælland."
/>

</Helmet>

      {/* HERO */}
      <section className="relative py-16 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 gradient-warm" />
        <div className="relative max-w-4xl mx-auto">
          <AnimatedSection>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
              {lang === "da" ? "Renovering og malerarbejde for private og erhverv" : t("services.extended.hero.title")}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10">
              {lang === "da" ? "Skal du ændre ruminddelingen, have et nyt køkken eller male før indflytning? Vælg en ydelse, eller send en liste med de opgaver, du vil have samlet i ét tilbud." : t("services.extended.hero.subtitle")}
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-primary" />
                  {t(`services.extended.hero.trust${i}` as Parameters<typeof t>[0])}
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {lang === "da" && (
      <nav aria-label="Vælg en maleropgave" className="px-6 max-w-5xl mx-auto">
        <div className="flex flex-wrap gap-x-6 gap-y-1 mt-5 justify-center">
              <Link to="/ydelser/indendoers-maling" className="py-2 font-medium text-primary hover:underline">Indvendig maling →</Link>
              <Link to="/ydelser/maling-ved-fraflytning" className="py-2 font-medium text-primary hover:underline">Maling ved fraflytning →</Link>
              <Link to="/ydelser/indendoers-maling#spartling-og-filt" className="py-2 font-medium text-primary hover:underline">Spartling og filt →</Link>
              <Link to="/ydelser/facademaling" className="py-2 font-medium text-primary hover:underline">Facademaling →</Link>
              <Link to="/ydelser/erhvervsmaling" className="py-2 font-medium text-primary hover:underline">Erhvervsmaling →</Link>
              <Link to="/ydelser/mindre-reparationer" className="py-2 font-medium text-primary hover:underline">Reparationer →</Link>
              <Link to="/ydelser/maler-aften-weekend" className="py-2 font-medium text-primary hover:underline">Aften og weekend →</Link>
            </div>
      </nav>
      )}

      {/* SERVICE CATEGORIES */}
      <section className="py-24 px-6 bg-card">
        <div className="max-w-6xl mx-auto space-y-16">

          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <AnimatedSection key={index}>
                <div className="bg-card rounded-3xl shadow-xl border border-border p-10">

                  {/* Service Image */}
                  <div className="mb-8 overflow-hidden rounded-2xl">
                    <img
                      src={category.image}
                      alt={t(`services.extended.${category.key}.title` as Parameters<typeof t>[0])}
                      loading="lazy"
                      className="w-full h-64 object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  {/* Title */}
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Icon className="text-primary" size={28} />
                    </div>

                    <h2 className="text-2xl md:text-3xl font-display font-semibold text-card-foreground">
                      {t(`services.extended.${category.key}.title` as Parameters<typeof t>[0])}
                    </h2>
                  </div>

                  {lang === "da" && (
                    <p className="text-muted-foreground mb-5">
                      {categoryIntros[index]}
                    </p>
                  )}
                  {/* Items */}
                  <div className="grid md:grid-cols-2 gap-4">
                    {Array.from({ length: category.items }).map((_, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <CheckCircle
                          size={18}
                          className="text-primary flex-shrink-0 mt-1"
                        />

                        <span>
                          {t(`services.extended.${category.key}.item${i + 1}` as Parameters<typeof t>[0])}
                        </span>
                      </div>
                    ))}
                  </div>


                  {category.href && (
                    <div className="mt-8">
                      <Link to={category.href} className="inline-block py-1 text-primary font-medium hover:underline">
                        {category.linkText} →
                      </Link>
                    </div>
                  )}

                </div>
              </AnimatedSection>
            );
          })}

        </div>
      </section>

      {lang === "da" && (
      <section className="py-14 px-6 bg-warm-surface">
        <div className="max-w-5xl mx-auto">
          <div className="grid gap-8 md:grid-cols-1">
            <div>
              <h2 className="font-display font-semibold mb-3 text-xl">Kan vi samle flere opgaver i ét tilbud?</h2>
              <p className="leading-relaxed text-muted-foreground">Ja. Lav gerne en kort liste rum for rum, så vi kan skelne mellem det, der skal med, og eventuelle tilvalg.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1 mt-5 ">
              <Link to="/ydelser/renovering" className="py-2 font-medium text-primary hover:underline">Se, hvad vi kan renovere →</Link>
              <Link to="/kontakt?opgave=renovering" className="py-2 font-medium text-primary hover:underline">Få ét samlet tilbud →</Link>
              <Link to="/priser" className="py-2 font-medium text-primary hover:underline">Se malerpriser →</Link>
            </div>
        </div>
      </section>
      )}

      {/* AREA LINK */}
      <section className="py-10 px-6 text-center flex flex-col items-center gap-3">
        <Link to="/ofte-stillede-spoergsmaal" className="inline-block py-1 text-primary font-medium hover:underline">
          Ofte stillede spørgsmål om malerarbejde →
        </Link>
        <Link to="/omraader" className="inline-block py-1 text-primary font-medium hover:underline">
          Se alle de områder, vi dækker →
        </Link>
      </section>

      {/* CTA */}
      <section className="relative py-28 px-6 overflow-hidden bg-primary">
        <AnimatedSection>
          <div className="relative max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-primary-foreground">
              {t("services.extended.cta.title")}
            </h2>
            <p className="text-lg mb-10 text-primary-foreground/90">
              {t("services.extended.cta.subtitle")}
            </p>
            <Link
              to="/kontakt"
              className="inline-block bg-primary-foreground text-primary px-10 py-4 rounded-lg font-semibold text-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              {t("services.extended.cta.button")}
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </>
  );
}
