import { Link } from "react-router-dom";
import ServicePageTemplate, { ServicePageData, ServicePageLabels } from "@/components/ServicePageTemplate";
import { EN_ROUTES, hreflangAlternates, langPath } from "@/lib/enRoutes";
import { PRICES } from "@/lib/prices";
import imgA from "@/assets/move-out-a.webp";
import imgB from "@/assets/move-out-b.webp";
import g1t from "@/assets/move-out-g1-t.webp";
import g1f from "@/assets/move-out-g1-f.webp";
import g2t from "@/assets/move-out-g2-t.webp";
import g2f from "@/assets/move-out-g2-f.webp";
import g3t from "@/assets/move-out-g3-t.webp";
import g3f from "@/assets/move-out-g3-f.webp";
import g4t from "@/assets/move-out-g4-t.webp";
import g4f from "@/assets/move-out-g4-f.webp";
import g5t from "@/assets/move-out-g5-t.webp";
import g5f from "@/assets/move-out-g5-f.webp";

const link = "text-primary hover:underline";
const PATH = "/ydelser/maling-ved-fraflytning";
const p = (daPath: string) => langPath(daPath, "en");

const enLabels: ServicePageLabels = {
  ctaButton: "Get a free quote",
  seeAlso: "See also",
  references: {
    title: "See our references",
    text: "Examples of painting work we have carried out for private clients and businesses.",
  },
  faqCard: { title: "Frequently asked questions", text: "Answers about quotes, price, process and areas." },
  cityPrefix: "Painters in",
  allServices: "See all our painting services",
  allAreas: "See all areas we cover",
  about: "Read more about MAN MALER",
  ctaText: "Contact us today for a free, non-binding quote.",
  breadcrumbAria: "Breadcrumb",
  faqHeading: () => "Frequently asked questions about move-out painting",
  citiesHeading: () => "Move-out painting in your area",
};

const data: ServicePageData = {
  lang: "en",
  labels: enLabels,
  alternates: hreflangAlternates(PATH),
  path: EN_ROUTES[PATH],
  name: "Move-out painting",
  serviceType: "Painting and restoration of an apartment at move-out",
  title: "Move-out painting & repairs | MAN MALER",
  description:
    "Painting and move-out repairs for apartments in Copenhagen and Zealand. Holes, filling and painting, ready for handover. Free quote.",
  keywords:
    "move-out restoration, move-out painting, painting a rental apartment, apartment painting at move-out, apartment restoration, painter for rental apartment, move-out painter, painting when moving out of a rental",
  breadcrumb: [{ name: "Home", to: "/" }, { name: "Services", to: "/ydelser" }, { name: "Move-out painting" }],
  h1: "Move-out painting and repairs in Copenhagen and Zealand",
  lead:
    "Is the apartment about to be handed back, or made ready for new tenants? We take care of the holes, the filling and the painting, so the home is ready on time. You get a free quote and a reply within 24 hours.",
  heroPoints: ["Ready for handover or new tenants", "Reply within 24 hours", "Free, non-binding quote"],
  image: { src: imgA, alt: "Empty apartment with covered floor, ready for painting" },
  images: [
    { src: imgA, alt: "Empty apartment with covered floor, ready for painting" },
    { src: imgB, alt: "Empty apartment with white walls and a wooden floor" },
  ],
  imageHeading: "The apartment ready for handover",
  imageParagraphs: [
    "A move-out has a date. The keys must be handed back, or the next tenants are moving in. So the painting has to fit a tight schedule.",
    "We cover, repair holes and damage, fill and paint walls and ceilings. When we are done, the apartment is ready for the inspection or the move-in.",
  ],
  summary: {
    heading: "In short",
    items: [
      "For tenants who are handing back, and for landlords who need the apartment ready for new tenants.",
      "Holes and damage are repaired and filled before painting.",
      "You get a written quote that states what is included.",
      "We can work outside opening hours and at weekends by agreement.",
    ],
  },
  intro: {
    heading: "What is move-out restoration?",
    paragraphs: [
      "When a tenant moves out, the apartment must be handed back in the condition the lease requires. That typically means repairing damage, filling holes, painting walls and ceilings and making the apartment look uniform. This is called move-out restoration, and the painting is often the biggest part of it.",
      <>
        What the tenant has to cover depends on the lease and on the Danish Tenancy Act (lejeloven). As a starting
        point, the tenant does not pay for normal wear and tear, and does not have to leave the apartment in better
        condition than it was in at move-in. You can read more at{" "}
        <a
          href="https://www.bolius.dk/depositum-ved-leje-af-lejlighed-saadan-faar-du-noget-af-det-tilbage-34994"
          target="_blank"
          rel="noopener"
          className={link}
        >
          Bolius
        </a>
        . We do not give legal advice, so if you are in doubt, check the lease or contact the Rent Tribunal (Huslejenævnet).
      </>,
      <>
        We help both sides. Tenants get the apartment put in order, so the inspection and handover go smoothly.
        Landlords, property managers and housing associations get the apartment ready quickly for the next tenants. You
        can also read about our <Link to={p("/b2b")} className={link}>B2B cooperation</Link>.
      </>,
    ],
  },
  steps: {
    heading: "How move-out painting works",
    items: [
      {
        title: "Photos and details",
        text: "Send photos of the rooms, the number of square metres and your handover date. Tell us if there are holes, nicotine, wallpaper or other damage.",
      },
      {
        title: "Inspection or quote",
        text: "If needed, we come by. Otherwise we give a quote based on the photos. The quote is written and shows what is included.",
      },
      {
        title: "Agreeing a time",
        text: "We agree a day and time so the work fits your handover or the new tenants' move-in, also outside opening hours if necessary.",
      },
      {
        title: "Repair and filling",
        text: "Holes, cracks and damage are repaired and filled, and the surfaces are sanded so the result is even.",
      },
      {
        title: "Painting and handover",
        text: "Walls and ceilings are painted. We remove the covering and go through the apartment with you, so it is ready for the inspection.",
      },
    ],
  },
  table: {
    heading: "What is typically included in the restoration?",
    intro:
      "What needs doing depends on the apartment and on the lease. These are the items we come across most often.",
    columns: ["Item", "What we do", "Keep in mind"],
    rows: [
      {
        p: "Holes and damage in walls",
        d: "Repairs and fills holes from screws, wall plugs and pictures.",
        h: "Deep holes and larger damage take longer.",
      },
      {
        p: "Walls and ceilings",
        d: "Paints two coats, usually in white or a neutral colour.",
        h: "Agree the colour with the landlord before we start.",
      },
      {
        p: "Nicotine and discolouration",
        d: "Pre-treats the stains so they do not show through the paint.",
        h: "Apartments where people have smoked need more preparation. Please send photos.",
      },
      {
        p: "Wallpaper",
        d: "Removes old wallpaper and prepares the wall.",
        h: "Wallpaper can change the schedule. Mention it when you write.",
      },
      {
        p: "Doors, frames and trim",
        d: "Paints doors, frames and skirting boards if they are to be included.",
        h: "Tell us whether they should be white or the colour should change.",
      },
      {
        p: "Sealant joints",
        d: "Seals joints with acrylic and silicone where needed.",
        h: "Often a small item, but it makes the handover look better.",
      },
    ],
  },
  price: {
    heading: "What does move-out painting cost?",
    paragraphs: [
      "The price depends on the size of the apartment, how much damage has to be repaired, and whether wallpaper has to be removed or nicotine treated. Here are the prices that most often apply. We give one overall quote once we have seen photos or been by.",
      "These factors matter most for the price:",
    ],
    priceList: [0, 1, 2, 8, 9, 12, 13, 15, 16].map((index) => PRICES[index]),
    priceListAfter: 1,
    items: [
      "Number of square metres and number of rooms.",
      "Number of holes and other damage.",
      "Wallpaper that has to be removed.",
      "Nicotine or heavy stains.",
      "Doors, frames and trim.",
      "Handover date and any work outside opening hours.",
    ],
    closing: (
      <>
        Send photos via the <Link to="/kontakt" className={link}>contact form</Link>, and you get a reply within 24
        hours. The quote is free and non-binding.
      </>
    ),
  },
  context: {
    heading: "For tenants, landlords and housing associations",
    paragraphs: [
      <>
        If you are a tenant handing back, send photos of the apartment before you book the inspection. Then you know
        what needs repairing and painting. If you are a landlord or property manager, we can take several apartments
        one after another. Read more about our <Link to={p("/b2b")} className={link}>painter hire and B2B cooperation</Link>.
      </>,
      <>
        We work all over Copenhagen and Zealand, including{" "}
        <Link to={p("/maler-hvidovre")} className={link}>Hvidovre</Link>,{" "}
        <Link to={p("/maler-brondby")} className={link}>Brøndby</Link>,{" "}
        <Link to={p("/maler-rodovre")} className={link}>Rødovre</Link>,{" "}
        <Link to={p("/maler-glostrup")} className={link}>Glostrup</Link>,{" "}
        <Link to={p("/maler-herlev")} className={link}>Herlev</Link>,{" "}
        <Link to={p("/maler-lyngby")} className={link}>Lyngby</Link>,{" "}
        <Link to={p("/maler-roskilde")} className={link}>Roskilde</Link>,{" "}
        <Link to={p("/maler-hillerod")} className={link}>Hillerød</Link> and{" "}
        <Link to={p("/maler-naestved")} className={link}>Næstved</Link>.
      </>,
      <>
        See also our <Link to={p("/ydelser/indendoers-maling")} className={link}>interior painting</Link>,{" "}
        <Link to={p("/ydelser/mindre-reparationer")} className={link}>minor repairs</Link>,{" "}
        <Link to={p("/ydelser/renovering")} className={link}>renovation</Link> and all our{" "}
        <Link to={p("/priser")} className={link}>prices</Link>. If a home needs to be painted and put in order after a
        death, you are also welcome to contact us.
      </>,
    ],
  },
  gallery: {
    heading: "From our jobs: apartments we have painted",
    intro:
      "Photos from real apartments where we have covered, repaired and painted. Click a photo to see it full size.",
    photos: [
      { thumb: g5t, full: g5f, alt: "Empty apartment with covered floor and a painter's ladder ready for work", caption: "Covered apartment, ready for painting" },
      { thumb: g1t, full: g1f, alt: "Painter on a ladder painting a ceiling and wall in an apartment", caption: "Painting a ceiling and wall" },
      { thumb: g2t, full: g2f, alt: "Painter painting the ceiling in a room with a window", caption: "Painting a ceiling" },
      { thumb: g3t, full: g3f, alt: "Painter painting the ceiling in a stairwell with a covered floor", caption: "Painting a ceiling in a stairwell" },
      { thumb: g4t, full: g4f, alt: "Painter painting a door and frame green", caption: "Painting a door and frame" },
    ],
    labels: {
      open: (alt) => `Open image: ${alt}`,
      close: "Close",
      prev: "Previous image",
      next: "Next image",
      counter: (current, total) => `${current} / ${total}`,
    },
  },
  faqs: [
    {
      q: "What is move-out restoration?",
      a: "It is the work that makes an apartment ready for handover when a tenant moves out: repairing damage, filling, painting and often cleaning. What the tenant has to cover is stated in the lease.",
    },
    {
      q: "Who pays for painting at move-out?",
      a: "It depends on the lease and the Danish Tenancy Act (lejeloven). As a starting point, the tenant does not pay for normal wear and tear, but for damage and neglect. If you are in doubt, check the lease or contact the Rent Tribunal (Huslejenævnet). We do not give legal advice.",
    },
    {
      q: "What does it cost to paint an apartment at move-out?",
      a: "It depends on the size and condition. Walls in two coats cost 65–150 DKK/m² incl. 25% VAT, ceilings 115 DKK/m², and filling walls starts from 85 DKK/m². Send photos and you get one overall quote.",
    },
    {
      q: "How soon can you start?",
      a: "It depends on how busy we are. Write when the apartment has to be handed back, and we will tell you whether we can make it. We reply within 24 hours.",
    },
    {
      q: "Can you paint at weekends or in the evening?",
      a: "Yes. You can reach us every day from 07:00 to 20:00. Evening and weekend painting appointments are arranged in advance.",
    },
    {
      q: "Can you also repair holes and damage before painting?",
      a: "Yes. We repair and fill holes and cracks before we paint. You can read more on the page about minor repairs.",
    },
    {
      q: "Can you help if people have smoked in the apartment?",
      a: "Yes, but it needs extra preparation, because nicotine can otherwise show through the paint. Send photos and we will assess the job.",
    },
    {
      q: "Do you work for landlords and housing associations?",
      a: "Yes. We are happy to take several apartments one after another and can agree a fixed arrangement with managers and associations. Read more about our B2B cooperation.",
    },
  ],
  ctaTitle: "Does the apartment need to be handed back soon?",
};

export default function ServiceMoveOutEn() {
  return <ServicePageTemplate data={data} />;
}
