import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useI18n } from "@/lib/i18n";
import AnimatedSection from "@/components/AnimatedSection";
import { Mail, MapPin, Phone, Clock, CheckCircle, Instagram, Facebook, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Helmet } from "react-helmet-async";

import { trackContact } from "@/lib/analytics";
import PhotoUpload from "@/components/PhotoUpload";
import QuoteAssistant from "@/components/QuoteAssistant";
import { services, surfaces } from "@/lib/quoteOptions";
import { upload } from "@vercel/blob/client";
import ExploreLinks from "@/components/ExploreLinks";
function TikTokIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.51a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.4a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.05a8.24 8.24 0 004.76 1.5V7.12a4.83 4.83 0 01-1-.43z" />
    </svg>
  );
}

const EMPTY = { name: "", phone: "", email: "", message: "", postalCode: "", date: "", accessDate: "" };
const showAssistant = import.meta.env.DEV || import.meta.env.VITE_QUOTE_ASSISTANT === "true";
const inputClass = "block w-full min-w-0 max-w-full rounded-xl border border-input bg-background px-3 py-3 text-base text-foreground focus:ring-2 focus:ring-primary focus:outline-none";

export default function Contact() {
  const { t, lang } = useI18n();
  const en = lang === "en";
  const { search } = useLocation();
  const [form, setForm] = useState(EMPTY);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedSurfaces, setSelectedSurfaces] = useState<string[]>([]);
  const [photos, setPhotos] = useState<File[]>([]);
  const [preparing, setPreparing] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [assisted, setAssisted] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const formStart = useRef<HTMLDivElement>(null);
  const lock = useRef(false);
  const confirmation = useRef<HTMLDivElement>(null);
  const renovating = selectedServices.includes("renovering");
  const moving = selectedServices.includes("fraflytning");
  const b2b = selectedServices.includes("b2b");

  useEffect(() => {
    const requested = new URLSearchParams(search).get("opgave");
    if (requested && services.some(([id]) => id === requested)) {
      setSelectedServices([requested]);
    }
  }, [search]);

  useEffect(() => {
    if (sent) confirmation.current?.focus();
  }, [sent]);

  useEffect(() => {
    if (assisted) {
      formStart.current?.focus({ preventScroll: true });
      formStart.current?.scrollIntoView({ block: "start" });
    }
  }, [assisted, reviewing]);

  const choices = (
    options: ReadonlyArray<readonly [string, string, string]>,
    selected: string[],
    setSelected: (next: string[]) => void
  ) => (
    <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
      {options.map(([id, daLabel, enLabel]) => (
        <label key={id} className="flex items-center gap-2 cursor-pointer text-sm border border-input rounded-xl p-3 has-[:checked]:border-primary">
          <input
            type="checkbox"
            value={id}
            className="size-4 shrink-0 accent-primary"
            checked={selected.includes(id)}
            onChange={(e) => setSelected(e.target.checked ? [...selected, id] : selected.filter((item) => item !== id))}
          />
          {en ? enLabel : daLabel}
        </label>
      ))}
    </div>
  );

  // The confirmation screen and the existing endpoint use exactly the same fields.
  const details = [
    form.postalCode && "Postnummer: " + form.postalCode,
    moving && form.accessDate && "Adgang fra: " + form.accessDate,
    form.date && (moving ? "Nøgleaflevering: " : "Ønsket dato: ") + form.date,
    selectedSurfaces.length && "Omfang: " + surfaces.filter(([id]) => selectedSurfaces.includes(id)).map(([, label]) => label).join(", "),
    form.message.trim(),
  ].filter(Boolean);
  const request = {
    name: form.name.trim(),
    email: form.email.trim(),
    phone: form.phone.trim(),
    message: details.join("\n"),
    services: services.filter(([id]) => selectedServices.includes(id)).map(([, label]) => label),
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (lock.current || preparing || sent || reviewing) return;
    if (![form.name, form.email, form.phone, form.message].every((v) => v.trim())) {
      toast.error(en ? "Please complete all required fields." : "Udfyld alle de obligatoriske felter.");
      return;
    }
    if (!selectedServices.length) {
      toast.error(t("contact.services.error"));
      return;
    }
    if (moving && form.date && form.accessDate && form.date < form.accessDate) {
      toast.error(en ? "Check the access and handover dates." : "Tjek datoerne for adgang og nøgleaflevering.");
      return;
    }
    if (assisted) setReviewing(true);
    else void sendRequest();
  };

  const sendRequest = async () => {
    if (lock.current || preparing || sent || (assisted && !reviewing)) return;
    lock.current = true;
    setSending(true);
    try {
      let photoUrls: string[] = [];
      if (photos.length) {
        try {
          const batch = crypto.randomUUID();
          const uploaded = await Promise.all(
            photos.map((file, index) => {
              const extension = file.name.split(".").pop()?.replace(/[^a-z0-9]/gi, "") || "jpg";
              return upload("inquiries/" + batch + "-" + index + "." + extension, file, {
                access: "public",
                handleUploadUrl: "/api/upload",
              });
            })
          );
          photoUrls = uploaded.map((blob) => blob.url);
        } catch {
          toast.error(t("contact.photos.uploadError"));
          return;
        }
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...request,
          photos: photoUrls,
        }),
      });
      if (!response.ok || (await response.json()).success !== true) {
        throw new Error("Unconfirmed submission");
      }
      setSent(true);
      setAssisted(false);
      setReviewing(false);
      setForm(EMPTY);
      setSelectedServices([]);
      setSelectedSurfaces([]);
      setPhotos([]);
      trackContact("conversion");
    } catch {
      toast.error(t("contact.error"));
    } finally {
      lock.current = false;
      setSending(false);
    }
  };

  const infoItems = [
    { icon: Phone, title: t("contact.info.phone.title"), value: t("contact.info.phone"), href: "tel:+4571316499" },
    { icon: Mail, title: "Email", value: t("contact.info.email"), href: "mailto:info@manmaler.dk" },
    { icon: MapPin, title: t("footer.address"), value: t("contact.info.address") },
    { icon: Clock, title: t("contact.info.hours"), value: `${t("contact.info.hours.weekdays")}`, note: t("contact.info.hours.note"), noteLink: { to: "/ydelser/maler-aften-weekend", label: t("contact.info.hours.link") } },
  ];

  return (
<>
<Helmet>

<title>Få tilbud på renovering og malerarbejde | MAN MALER</title>

<meta
name="description"
content="Få ét tilbud på din renovering eller maleropgave. Send dit postnummer, den ønskede dato og op til 8 billeder til MAN MALER, eller ring på 71 31 64 99."
/>

<meta
name="keywords"
content="kontakt maler, maler tilbud københavn, få tilbud maler, maler sjælland kontakt, malerfirma københavn"
/>

<meta name="robots" content="index, follow" />

<link rel="canonical" href="https://manmaler.dk/kontakt" />

{/* OpenGraph */}

<meta property="og:title" content="Få tilbud på renovering og malerarbejde | MAN MALER" />

<meta
property="og:description"
content="Få ét tilbud på din renovering eller maleropgave. Send dit postnummer, den ønskede dato og op til 8 billeder til MAN MALER, eller ring på 71 31 64 99."
/>

<meta property="og:type" content="website" />

<meta property="og:url" content="https://manmaler.dk/kontakt" />

<meta property="og:image" content="https://manmaler.dk/og-contact.jpg" />

{/* Twitter */}

<meta name="twitter:card" content="summary_large_image" />

<meta name="twitter:title" content="Få tilbud på renovering og malerarbejde | MAN MALER" />

<meta
name="twitter:description"
content="Få ét tilbud på din renovering eller maleropgave. Send dit postnummer, den ønskede dato og op til 8 billeder til MAN MALER, eller ring på 71 31 64 99."
/>

</Helmet>
      {/* HERO */}
      <section className="relative py-12 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 gradient-warm" />
        <div className="relative max-w-4xl mx-auto">
          <AnimatedSection>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6 text-foreground">
              {lang === "da" ? "Få tilbud på renovering og malerarbejde" : t("contact.title")}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              {lang === "da" ? "Beskriv kort, hvad der skal laves i hvert rum, og hvornår det skal være færdigt. Du kan vedhæfte op til 8 billeder. Vi svarer typisk inden for 24 timer." : t("contact.subtitle")}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-10 px-4 sm:px-6 bg-card">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-start">
          {/* FORM */}
          <AnimatedSection>
            <div className="bg-card p-4 sm:p-7 rounded-3xl shadow-xl border border-border">
             <h2 className="text-2xl font-display font-semibold mb-6 text-card-foreground">
  {t("contact.form.title")}
</h2>

{sent ? (
  <AnimatedSection>
    <div ref={confirmation} role="status" tabIndex={-1} className="text-center py-10 flex flex-col items-center scroll-mt-24">

      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
        <CheckCircle size={32} className="text-primary" />
      </div>

      <h3 className="text-xl font-semibold text-foreground mb-2">
        {t("contact.success.title")}
      </h3>

      <p className="text-muted-foreground max-w-sm mb-6">
        {t("contact.success.description")}
      </p>

      <button
        type="button"
        onClick={() => setSent(false)}
        className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:scale-[1.02] hover:shadow-md transition"
      >
        {t("contact.success.button")}
      </button>

    </div>
  </AnimatedSection>
) : (

            <div ref={formStart} tabIndex={-1} className="scroll-mt-24 focus:outline-none">
              {showAssistant && !en && !assisted && !sending && !preparing && (
                <QuoteAssistant
                  job={{ services: selectedServices, surfaces: selectedSurfaces, postalCode: form.postalCode, date: form.date, accessDate: form.accessDate }}
                  hasPhotos={photos.length > 0}
                  onApply={(result) => {
                    const message = [form.message.trim(), result.message].filter(Boolean).join("\n");
                    if (message.length > 1000) {
                      toast.error("Forkort beskrivelsen i formularen, så der er plads til udkastet.");
                      return;
                    }
                    setForm({ ...form, postalCode: result.postalCode, date: result.date, accessDate: result.accessDate ?? form.accessDate, message });
                    setSelectedServices(result.services);
                    setSelectedSurfaces(result.surfaces);
                    setAssisted(true);
                  }}
                />
              )}
              {assisted && !reviewing && (
                <p className="mb-5 rounded-xl bg-warm-surface p-4 text-sm" role="status">
                  {en ? "Check the draft and add your contact details. You can review it before sending."
                    : "Dit udkast er sat ind. Tjek oplysningerne, og tilføj dine kontaktoplysninger. Du ser en oversigt, før du sender."}
                </p>
              )}
              {reviewing && (
                <section aria-labelledby="review-title" className="space-y-4 [overflow-wrap:anywhere]">
                  <h3 id="review-title" className="font-display text-xl font-bold">{en ? "Review your request" : "Tjek din forespørgsel"}</h3>
                  <div className="space-y-3 rounded-xl bg-warm-surface p-4 text-sm">
                    <p className="font-semibold">{request.services.join(", ")}</p>
                    <p className="whitespace-pre-line">{request.message}</p>
                    <p>{request.name}<br />{request.phone}<br />{request.email}</p>
                    {photos.length > 0 && <p>{en ? "Photos" : "Billeder"} ({photos.length}) · {photos.map((file) => file.name).join(", ")}</p>}
                  </div>
                  <p className="text-sm">{en ? "Only the details above and selected photos go to MAN MALER. The team confirms prices and dates separately." : "Kun oplysningerne ovenfor og de valgte billeder sendes til MAN MALER. Teamet bekræfter pris og tidspunkt særskilt."}</p>
                  <button type="button" disabled={sending} onClick={sendRequest} className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-800 px-3 py-3.5 font-semibold text-white hover:bg-orange-900 disabled:opacity-60">
                    {sending && <Loader2 className="animate-spin" size={18} />}
                    {en ? "Confirm and send request" : "Bekræft og send forespørgsel"}
                  </button>
                  <button type="button" disabled={sending} className="w-full py-3 font-semibold underline" onClick={() => setReviewing(false)}>
                    {en ? "Edit details" : "Ret oplysninger"}
                  </button>
                </section>
              )}
              <form onSubmit={handleSubmit} aria-busy={sending} hidden={reviewing}>
                <fieldset disabled={sending || reviewing} className="min-w-0 space-y-6">
                  {(["name", "email", "phone"] as const).map((field) => (
                    <label className="block text-sm font-medium" key={field}>
                      {t(field === "name" ? "contact.name" : field === "email" ? "contact.email" : "contact.phone")} *
                      <input
                        className={inputClass + " mt-2"}
                        type={field === "name" ? "text" : field === "phone" ? "tel" : "email"}
                        autoComplete={field === "phone" ? "tel" : field}
                        name={field}
                        required
                        maxLength={field === "phone" ? 20 : field === "name" ? 100 : 255}
                        pattern={field === "phone" ? "[0-9+ ]{8,20}" : undefined}
                        value={form[field]}
                        onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                      />
                    </label>
                  ))}
                  <fieldset>
                    <legend className="text-sm font-medium mb-2">{t("contact.services.label")} *</legend>
                    {choices(services, selectedServices, setSelectedServices)}
                  </fieldset>
                  <fieldset className="min-w-0 space-y-3">
                    <legend className="text-sm font-medium">{en ? "Where and when? (optional)" : "Hvor og hvornår? (valgfrit)"}</legend>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-3">
                      <label className="text-sm min-w-0">
                        {en ? "Postcode" : "Postnummer"}
                        <input
                          name="postalCode" autoComplete="postal-code" inputMode="numeric" pattern="[0-9]{4}"
                          maxLength={4} placeholder="2100" className={inputClass + " mt-1"}
                          value={form.postalCode} onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                        />
                      </label>
                      {moving && (
                        <label className="text-sm min-w-0">
                          {en ? "Access from" : "Adgang fra"}
                          <input type="date" name="accessDate" className={inputClass + " mt-1"} value={form.accessDate}
                            onChange={(e) => setForm({ ...form, accessDate: e.target.value })} />
                        </label>
                      )}
                      <label className="text-sm min-w-0">
                        {moving ? (en ? "Key handover" : "Nøgleaflevering") : (en ? "Preferred date" : "Ønsket dato")}
                        <input type="date" name="date" className={inputClass + " mt-1"} value={form.date}
                          min={moving ? form.accessDate : undefined} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                      </label>
                    </div>
                  </fieldset>
                  <fieldset>
                    <legend className="text-sm font-medium mb-2">{en ? "What does the job include? (optional)" : "Hvad omfatter opgaven? (valgfrit)"}</legend>
                    {choices(surfaces, selectedSurfaces, setSelectedSurfaces)}
                  </fieldset>
                  {b2b && (
                    <p className="text-sm text-muted-foreground">
                      {en ? "Include your company, location, staffing needs and dates. Email documents to " : "Skriv firma, arbejdssted, antal malere og periode. Send eventuelle dokumenter til "}
                      <a className="underline" href="mailto:info@manmaler.dk">info@manmaler.dk</a>.
                    </p>
                  )}
                {/* Message / Details */}
                <div>
                  <label htmlFor="details" className="block text-sm font-medium mb-2 text-foreground">
                    {t("contact.details.label")} <span className="text-destructive">*</span>
                  </label>
                  <p className="text-xs text-muted-foreground mb-2">
                    {b2b ? (en ? "Describe the assignment and expected start date." : "Beskriv opgaven og den forventede opstart.") : renovating
                      ? (en ? "List the rooms, what to change and what to keep. Include the floor area if known." : "Skriv, hvilke rum det gælder, hvad der skal ændres, og hvad du vil bevare. Angiv gerne gulvarealet.")
                      : t("contact.details.hint")}
                  </p>
                  <textarea
                    id="details" name="message"
                    required
                    rows={5}
                    maxLength={1000}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={b2b ? undefined : renovating
                      ? (en ? "Example: Divide the living room with a new wall and door, keep the oak floor and paint both rooms." : "Vi vil dele stuen med en gipsvæg og en dør, bevare egetræsgulvet og få malet begge rum.")
                      : t("contact.details.placeholder")}
                    className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground focus:ring-2 focus:ring-primary focus:outline-none transition resize-none placeholder:text-muted-foreground/60"
                  />
                </div>

                {/* Photos (optional) */}
                <div>
                  <span className="block text-sm font-medium mb-2 text-foreground">
                    {t("contact.photos.label")}
                  </span>
                  <PhotoUpload
                    files={photos}
                    onChange={setPhotos}
                    onBusyChange={setPreparing}
                    disabled={sending}
                    labels={{
                      button: t("contact.photos.button"),
                      hint: t("contact.photos.hint"),
                      remove: t("contact.photos.remove"),
                      tooLarge: t("contact.photos.tooLarge"),
                      limit: t("contact.photos.limit"),
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending || preparing}
                  className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl font-semibold hover:bg-cta-hover hover:scale-[1.02] hover:shadow-lg transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {sending && <Loader2 size={18} className="animate-spin" />}
                  {assisted ? (en ? "Review request" : "Gennemse forespørgsel") : t("contact.send")}
                </button>
                </fieldset>
              </form>
            </div>

)}

{!sent && (
  <div className="mt-6 text-sm text-muted-foreground flex items-center gap-2">
    <CheckCircle size={16} className="text-primary" />
    {t("contact.response.time")}
  </div>
)}
            </div>
          </AnimatedSection>

          {/* INFO PANEL */}
          <AnimatedSection delay={0.2}>
            <div className="space-y-10">
              <h2 className="text-2xl font-display font-semibold text-card-foreground">
                {en ? t("contact.info.title") : "Vil du hellere tale med os?"}
              </h2>

              <div className="space-y-6">
                {infoItems.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-warm-surface hover:bg-warm-surface-hover transition">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="text-primary" size={22} />
                      </div>
                      <div>
                        <p className="font-semibold mb-1 text-foreground">{item.title}</p>
                        {item.href ? (
                          <a href={item.href} className="inline-block py-1 text-muted-foreground text-sm hover:text-primary transition">
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-muted-foreground text-sm">{item.value}</p>
                        )}
                        {item.note && (
                          <p className="text-muted-foreground/80 text-sm mt-1 leading-relaxed">{item.note}</p>
                        )}
                        {item.noteLink && (
                          <Link to={item.noteLink.to} className="inline-block py-1 text-sm text-primary hover:underline">
                            {item.noteLink.label} →
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Social Media CTA */}
              <div className="p-8 rounded-2xl bg-primary text-primary-foreground">
                <h3 className="font-semibold text-lg mb-3">{en ? "Follow us on social media" : "Følg os på sociale medier"}</h3>
                <p className="text-primary-foreground/90 mb-5 text-sm">
                  {en ? "See our latest work." : "Se vores seneste projekter og få inspiration."}
                </p>
                <div className="flex gap-3">
                  {[
                    { icon: Instagram, href: "https://www.instagram.com/manmaler.dk/", label: "Instagram" },
                    { icon: Facebook, href: "https://www.facebook.com/profile.php?id=61579050129336", label: "Facebook" },
                    { icon: TikTokIcon, href: "https://www.tiktok.com/@malerhusetdk", label: "TikTok" },
                  ].map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/30 transition"
                        aria-label={social.label}
                      >
                        <Icon size={18} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {lang === "da" && (
      <section className="py-14 px-6 bg-warm-surface">
        <div className="max-w-5xl mx-auto">
          <div className="grid gap-8 md:grid-cols-1">
            <div>
              <h2 className="font-display font-semibold mb-3 text-xl">Er det gratis at bede om et tilbud?</h2>
              <p className="leading-relaxed text-muted-foreground">Ja. Det er gratis og uforpligtende at sende os din opgave.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-1 mt-5 ">
              <Link to="/priser" className="py-2 font-medium text-primary hover:underline">Vejledende priser →</Link>
              <Link to="/referencer" className="py-2 font-medium text-primary hover:underline">Se tidligere opgaver →</Link>
            </div>
        </div>
      </section>
      )}

      <ExploreLinks />
    </>
  );
}
