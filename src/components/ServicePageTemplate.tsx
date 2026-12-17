import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { CheckCircle, Clock, MapPin, ShieldCheck } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import Breadcrumbs, { Crumb } from "@/components/Breadcrumbs";
import PriceTable from "@/components/PriceTable";
import type { PriceRow } from "@/lib/prices";
import PhotoGallery, { GalleryLabels, GalleryPhoto } from "@/components/PhotoGallery";
import { cityNameEn, langPath } from "@/lib/enRoutes";
import { painterIn, CITIES, FAQ_PATH, SERVICE_PAGES } from "@/lib/cities";

export interface ServicePageLabels {
  ctaButton: string;
  seeAlso: string;
  references: { title: string; text: string };
  faqCard: { title: string; text: string };
  cityPrefix: string;
  allServices: string;
  allAreas: string;
  about: string;
  ctaText: string;
  breadcrumbAria: string;
  faqHeading: (name: string) => string;
  citiesHeading: (name: string) => string;
}

const DA_LABELS: ServicePageLabels = {
  ctaButton: "Få et gratis tilbud",
  seeAlso: "Se også",
  references: {
    title: "Se vores referencer",
    text: "Eksempler på malerarbejde, vi har udført for private og virksomheder.",
  },
  faqCard: { title: "Ofte stillede spørgsmål", text: "Svar om tilbud, pris, forløb og områder." },
  cityPrefix: "Maler i",
  allServices: "Se alle vores malerydelser",
  allAreas: "Se alle de områder, vi dækker",
  about: "Læs mere om MAN MALER",
  ctaText: "Kontakt os i dag for et gratis og uforpligtende tilbud.",
  breadcrumbAria: "Brødkrumme",
  faqHeading: (name) => `Ofte stillede spørgsmål om ${name.toLowerCase()}`,
  citiesHeading: (name) => `${name} i dit område`,
};

const ORIGIN = "https://manmaler.dk";

export interface ServicePageData {
  path: string;
  name: string;
  serviceType: string;
  title: string;
  description: string;
  keywords: string;
  h1: string;
  lead: string;
  heroPoints: [string, string, string];
  image: { src: string; alt: string };
  images?: { src: string; alt: string }[];
  imageHeading: string;
  imageParagraphs: ReactNode[];
  lang?: "da" | "en";
  labels?: ServicePageLabels;
  alternates?: { hreflang: string; href: string }[];
  breadcrumb?: Crumb[];
  summary?: { heading: string; items: string[] };
  intro: { heading: string; paragraphs: ReactNode[] };
  relatedService?: { heading: string; description: string; photoTip: string; linkLabel: string };
  steps: { heading: string; items: { title: string; text: string }[] };
  table: {
    heading: string;
    intro: string;
    columns: [string, string, string];
    rows: { p: string; d: ReactNode; h: ReactNode }[];
  };
  price: { heading: string; paragraphs: ReactNode[]; items: string[]; closing: ReactNode; priceList?: PriceRow[]; priceListAfter?: number };
  context: { heading: string; paragraphs: ReactNode[] };
  gallery?: { heading: string; intro: string; photos: GalleryPhoto[]; labels: GalleryLabels };
  faqs: { q: string; a: string }[];
  ctaTitle: string;
  quote?: { text: string; to: string };
  guide?: { id?: string; title: string; paragraphs: string[]; to?: string; link?: string }[];
  more?: { to: string; label: string }[];
}

export default function ServicePageTemplate({ data }: { data: ServicePageData }) {
  const url = `${ORIGIN}${data.path}`;
  const lang = data.lang ?? "da";
  const L = data.labels ?? DA_LABELS;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: data.name,
    serviceType: data.serviceType,
    description: data.description,
    url,
    provider: { "@id": `${ORIGIN}/#organization` },
    areaServed: CITIES.map((city) => ({ "@type": "City", name: city.name })),
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${ORIGIN}/kontakt`,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  const abs = (src: string) => (src.startsWith("http") ? src : `${ORIGIN}${src}`);
  const gallerySchema = data.gallery && {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: data.gallery.heading,
    url,
    image: data.gallery.photos.map((photo) => ({
      "@type": "ImageObject",
      contentUrl: abs(photo.full),
      thumbnailUrl: abs(photo.thumb),
      name: photo.caption,
      description: photo.alt,
      creator: { "@type": "Organization", name: "MAN MALER", url: ORIGIN },
      creditText: "MAN MALER",
      copyrightNotice: `© ${new Date().getFullYear()} MAN MALER`,
    })),
  };

  return (
    <>
      <Helmet>
        <html lang={lang} />
        <title>{data.title}</title>
        <meta name="description" content={data.description} />
        <meta name="keywords" content={data.keywords} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={url} />
        {data.alternates?.map((alternate) => (
          <link key={alternate.hreflang} rel="alternate" hrefLang={alternate.hreflang} href={alternate.href} />
        ))}

        <meta property="og:title" content={data.title} />
        <meta property="og:description" content={data.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${ORIGIN}/og-image.jpg`} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={data.title} />
        <meta name="twitter:description" content={data.description} />

        <script type="application/ld+json">{JSON.stringify(serviceSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        {gallerySchema && <script type="application/ld+json">{JSON.stringify(gallerySchema)}</script>}
      </Helmet>

      {/* HERO */}
      <section className="relative pt-10 pb-14 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 gradient-warm" />
        <div className="relative max-w-4xl mx-auto">
          <Breadcrumbs
            ariaLabel={L.breadcrumbAria}
            items={
              data.breadcrumb ?? [
                { name: "Forside", to: "/" },
                { name: "Ydelser", to: "/ydelser" },
                { name: data.name },
              ]
            }
          />
          <AnimatedSection>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
              {data.h1}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10">{data.lead}</p>
            <Link
              to={data.quote?.to ?? "/kontakt"}
              className="inline-block bg-primary text-primary-foreground px-6 py-4 rounded-lg font-semibold text-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              {data.quote?.text ?? L.ctaButton}
            </Link>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-6 text-sm text-muted-foreground mt-6">
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-primary" />
                {data.heroPoints[0]}
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-primary" />
                {data.heroPoints[1]}
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-primary" />
                {data.heroPoints[2]}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* IMAGE */}
      <section className="py-20 px-6 bg-card">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <AnimatedSection>
            {data.images && data.images.length > 1 ? (
              <div className="grid grid-cols-2 gap-3">
                {data.images.map((photo, index) => (
                  <div key={photo.src} className="rounded-2xl overflow-hidden shadow-lg">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={800}
                      height={1067}
                      loading={index === 0 ? "eager" : "lazy"}
                      className="w-full aspect-[3/4] object-cover"
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={data.image.src}
                  alt={data.image.alt}
                  width={800}
                  height={600}
                  loading="eager"
                  className="w-full h-72 object-cover"
                />
              </div>
            )}
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-4 text-card-foreground">
              {data.imageHeading}
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              {data.imageParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* SUMMARY */}
      {data.summary && (
        <section className="px-6 pt-20">
          <div className="max-w-4xl mx-auto">
            <AnimatedSection>
              <div className="p-6 md:p-8 rounded-2xl bg-warm-surface border border-border">
                <h2 className="text-xl md:text-2xl font-display font-semibold mb-4 text-foreground">
                  {data.summary.heading}
                </h2>
                <ul className="space-y-3">
                  {data.summary.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-foreground leading-relaxed">
                      <CheckCircle size={20} className="text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* INTRO */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-6 text-foreground">
              {data.intro.heading}
            </h2>
            <div className="space-y-5 text-muted-foreground leading-relaxed">
              {data.intro.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {data.relatedService && (
        <section className="px-6 pb-16" aria-labelledby="related-service-heading">
          <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-card p-6 sm:p-8">
            <h2 id="related-service-heading" className="mb-3 text-2xl font-display font-semibold text-card-foreground">
              {data.relatedService.heading}
            </h2>
            <p className="mb-3 max-w-prose leading-relaxed text-muted-foreground">{data.relatedService.description}</p>
            <p className="mb-5 max-w-prose leading-relaxed text-muted-foreground">{data.relatedService.photoTip}</p>
            <Link
              to={langPath("/kontakt", lang)}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {data.relatedService.linkLabel}
            </Link>
          </div>
        </section>
      )}

      {data.guide?.map((section) => (
        <section key={section.title} id={section.id} className="px-6 pb-10 scroll-mt-28">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-3 text-2xl font-display font-semibold">{section.title}</h2>
            {section.paragraphs.map((text) => (
              <p key={text} className="mb-3 leading-relaxed text-muted-foreground">{text}</p>
            ))}
            {section.to && <Link className="inline-block py-2 text-primary font-medium hover:underline" to={section.to}>{section.link} →</Link>}
          </div>
        </section>
      ))}
      {data.more && (
        <div className="mx-auto max-w-4xl px-6 pb-14 flex flex-wrap gap-x-6 gap-y-1">
          {data.more.map(({ to, label }) => (
            <Link key={to} to={to} className="py-2 font-medium text-primary hover:underline">{label} →</Link>
          ))}
        </div>
      )}

      {/* STEPS */}
      <section className="py-20 px-6 bg-card">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-8 text-card-foreground">
              {data.steps.heading}
            </h2>
            <ol className="space-y-5">
              {data.steps.items.map((step, index) => (
                <li key={step.title} className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-card-foreground mb-1">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </AnimatedSection>
        </div>
      </section>

      {/* TABLE */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-4 text-foreground">
              {data.table.heading}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">{data.table.intro}</p>

            {/* Mobile: stacked cards, no horizontal scroll */}
            <div className="grid gap-4 md:hidden">
              {data.table.rows.map((row) => (
                <div key={row.p} className="p-4 rounded-xl bg-warm-surface border border-border">
                  <p className="font-semibold text-foreground mb-2">{row.p}</p>
                  <p className="text-sm text-muted-foreground mb-2">
                    <span className="font-medium text-foreground">{data.table.columns[1]}: </span>
                    {row.d}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">{data.table.columns[2]}: </span>
                    {row.h}
                  </p>
                </div>
              ))}
            </div>

            {/* Tablet/desktop: full table, no scroll needed */}
            <div className="hidden md:block">
              <table className="w-full text-sm border-collapse table-fixed">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="py-3 pr-4 font-semibold text-foreground w-1/5">{data.table.columns[0]}</th>
                    <th className="py-3 pr-4 font-semibold text-foreground w-2/5">{data.table.columns[1]}</th>
                    <th className="py-3 font-semibold text-foreground w-2/5">{data.table.columns[2]}</th>
                  </tr>
                </thead>
                <tbody>
                  {data.table.rows.map((row) => (
                    <tr key={row.p} className="border-b border-border align-top">
                      <td className="py-3 pr-4 font-medium text-foreground">{row.p}</td>
                      <td className="py-3 pr-4 text-muted-foreground">{row.d}</td>
                      <td className="py-3 text-muted-foreground">{row.h}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* PRICE */}
      <section className="py-20 px-6 bg-card">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-6 text-card-foreground">
              {data.price.heading}
            </h2>
            <div className="space-y-5 text-muted-foreground leading-relaxed mb-8">
              {data.price.paragraphs.slice(0, data.price.priceListAfter ?? data.price.paragraphs.length).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            {data.price.priceList && (
              <div className="mb-8">
                <PriceTable rows={data.price.priceList} lang={lang} />
                <p className="text-sm text-muted-foreground mt-3">
                  {lang === "en" ? (
                    <>
                      Prices are in DKK incl. 25% VAT and indicative. See all prices on the{" "}
                      <Link to="/en/prices" className="text-primary hover:underline">prices page</Link>.
                    </>
                  ) : (
                    <>
                      Priserne er i DKK inkl. 25 % moms og vejledende. Se alle priser på{" "}
                      <Link to="/priser" className="text-primary hover:underline">prissiden</Link>.
                    </>
                  )}
                </p>
              </div>
            )}
            {data.price.priceListAfter !== undefined && (
              <div className="space-y-5 text-muted-foreground leading-relaxed mb-8">
                {data.price.paragraphs.slice(data.price.priceListAfter).map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            )}
            <ul className="space-y-2 mb-8">
              {data.price.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-muted-foreground">
                  <CheckCircle size={18} className="text-primary flex-shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-muted-foreground leading-relaxed">{data.price.closing}</p>
          </AnimatedSection>
        </div>
      </section>

      {/* CONTEXT */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-6 text-foreground">
              {data.context.heading}
            </h2>
            <div className="space-y-5 text-muted-foreground leading-relaxed">
              {data.context.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* GALLERY */}
      {data.gallery && (
        <section className="py-20 px-6 bg-card">
          <div className="max-w-5xl mx-auto">
            <AnimatedSection>
              <h2 className="text-2xl md:text-3xl font-display font-semibold mb-4 text-card-foreground">
                {data.gallery.heading}
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8 max-w-3xl">{data.gallery.intro}</p>
              <PhotoGallery
                photos={data.gallery.photos}
                labels={data.gallery.labels}
                title={data.gallery.heading}
              />
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className={`py-20 px-6 ${data.gallery ? "" : "bg-card"}`}>
        <div className="max-w-3xl mx-auto">
          <AnimatedSection>
            <h2 className="text-2xl md:text-3xl font-display font-semibold mb-10 text-center text-card-foreground">
              {L.faqHeading(data.name)}
            </h2>
            <div className="space-y-8">
              {data.faqs.map((faq) => (
                <div key={faq.q}>
                  <h3 className="font-semibold text-lg text-card-foreground mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* RELATED + CITIES */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <h2 className="text-xl md:text-2xl font-display font-semibold mb-6 text-foreground text-center">
              {L.seeAlso}
            </h2>
            <div className="grid md:grid-cols-2 gap-4 mb-14">
              {SERVICE_PAGES.filter((service) => service.path !== data.path).map((service) => (
                <Link
                  key={service.path}
                  to={langPath(service.path, lang)}
                  className="block p-5 rounded-xl bg-warm-surface hover:bg-warm-surface-hover transition border border-border"
                >
                  <span className="font-semibold text-foreground block mb-1">
                    {lang === "en" ? service.nameEn : service.name} →
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {lang === "en" ? service.blurbEn : service.blurb}
                  </span>
                </Link>
              ))}
              <Link
                to="/referencer"
                className="block p-5 rounded-xl bg-warm-surface hover:bg-warm-surface-hover transition border border-border"
              >
                <span className="font-semibold text-foreground block mb-1">{L.references.title} →</span>
                <span className="text-sm text-muted-foreground">
                  {L.references.text}
                </span>
              </Link>
              <Link
                to={langPath(FAQ_PATH, lang)}
                className="block p-5 rounded-xl bg-warm-surface hover:bg-warm-surface-hover transition border border-border"
              >
                <span className="font-semibold text-foreground block mb-1">{L.faqCard.title} →</span>
                <span className="text-sm text-muted-foreground">
                  {L.faqCard.text}
                </span>
              </Link>
            </div>

            <h2 className="text-xl md:text-2xl font-display font-semibold mb-6 text-foreground text-center">
              {L.citiesHeading(data.name)}
            </h2>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {CITIES.map((city) => (
                <Link
                  key={city.path}
                  to={langPath(city.path, lang)}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-warm-surface hover:bg-warm-surface-hover transition text-sm font-medium text-foreground border border-border"
                >
                  <MapPin size={14} className="text-primary flex-shrink-0" />
                  {lang === "en" ? L.cityPrefix + " " + cityNameEn(city.name) : painterIn(city.name)}
                </Link>
              ))}
            </div>
            <div className="text-center flex flex-col items-center gap-2">
              <Link to="/ydelser" className="inline-block py-1 text-primary font-medium hover:underline">
                {L.allServices} →
              </Link>
              <Link to={langPath("/omraader", lang)} className="inline-block py-1.5 text-sm text-muted-foreground hover:underline">
                {L.allAreas} →
              </Link>
              <Link to="/om-os" className="inline-block py-1.5 text-sm text-muted-foreground hover:underline">
                {L.about} →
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
              {data.ctaTitle}
            </h2>
            <p className="text-lg mb-10 text-primary-foreground/90">
              {L.ctaText}
            </p>
            <Link
              to={data.quote?.to ?? "/kontakt"}
              className="inline-block bg-primary-foreground text-primary px-6 py-4 rounded-lg font-semibold text-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
            >
              {data.quote?.text ?? L.ctaButton}
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </>
  );
}
