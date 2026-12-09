import { Link } from "react-router-dom";
import ServicePageTemplate, { ServicePageData, ServicePageLabels } from "@/components/ServicePageTemplate";
import { EN_ROUTES, hreflangAlternates, langPath } from "@/lib/enRoutes";
import { PRICES } from "@/lib/prices";
import imgA from "@/assets/b2b-gallery-1-t.webp";
import imgB from "@/assets/b2b-gallery-6-t.webp";
import g1t from "@/assets/b2b-gallery-1-t.webp";
import g1f from "@/assets/b2b-gallery-1-f.webp";
import g5t from "@/assets/b2b-gallery-5-t.webp";
import g5f from "@/assets/b2b-gallery-5-f.webp";
import g6t from "@/assets/b2b-gallery-6-t.webp";
import g6f from "@/assets/b2b-gallery-6-f.webp";
import g7t from "@/assets/b2b-gallery-7-t.webp";
import g7f from "@/assets/b2b-gallery-7-f.webp";

const link = "text-primary hover:underline";
const PATH = "/ydelser/mindre-reparationer";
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
  faqHeading: () => "Frequently asked questions about minor repairs",
  citiesHeading: () => "Minor repairs in your area",
};

const data: ServicePageData = {
  lang: "en",
  labels: enLabels,
  alternates: hreflangAlternates(PATH),
  path: EN_ROUTES[PATH],
  name: "Minor repairs",
  serviceType: "Minor repairs and filling in homes",
  title: "Repairing holes in walls | Minor repairs – MAN MALER",
  description:
    "Repair of holes, cracks and small damage in walls, also after door installation. Filling and painting so the wall looks neat. Free quote.",
  keywords:
    "repairing holes in walls, filling holes in walls, repairing deep holes in walls, repairing large holes in walls, minor repairs, repair after door installation, filling holes, small repairs apartment",
  breadcrumb: [{ name: "Home", to: "/" }, { name: "Services", to: "/ydelser" }, { name: "Minor repairs" }],
  h1: "Repairing holes in walls and other minor repairs",
  lead:
    "A hole from a picture, a scratch from moving, or the edges around a newly fitted door? Small damage spoils the overall impression. We repair, fill and paint so the damage cannot be seen.",
  heroPoints: ["Small jobs are welcome", "Reply within 24 hours", "Covering Copenhagen and all of Zealand"],
  image: { src: imgA, alt: "Painter filling the wall above a door in a hallway with a red float" },
  images: [
    { src: imgA, alt: "Painter filling the wall above a door in a hallway with a red float" },
    { src: imgB, alt: "Painter smoothing a wall with a red float in an apartment" },
  ],
  imageHeading: "Small damage, neatly done",
  imageParagraphs: [
    "Minor repairs are often what makes the difference between an apartment that looks finished and one that does not. It can be screw holes, cracks or edges that have become uneven.",
    "We fill, sand and paint so the repair disappears into the wall. Both small and large jobs are welcome.",
  ],
  summary: {
    heading: "In short",
    items: [
      "Holes, cracks and small damage in walls and ceilings.",
      "Repair and painting after fitting doors, frames and trim.",
      "You get a price in advance, and small jobs are charged by time.",
      "Can be combined with painting the whole room.",
    ],
  },
  intro: {
    heading: "Which repairs can we take on?",
    paragraphs: [
      "We repair holes in walls, from small screw holes to deep and large holes, cracks in filled walls and damage caused by moving and by tradesmen.",
      <>
        After new doors are fitted there are often edges, filler and trim that need sanding and painting. We do that too.
        You can read more about our{" "}
        <Link to={p("/ydelser/indendoers-maling")} className={link}>interior painting</Link>.
      </>,
      "If the repair is to be followed by painting, we can paint the whole wall so the colour is even. Otherwise we touch up locally where possible.",
    ],
  },
  steps: {
    heading: "How a repair works",
    items: [
      {
        title: "Photos and description",
        text: "Send a few photos and tell us how many damaged spots there are and where they are.",
      },
      {
        title: "Price in advance",
        text: "You get a price before we start. Small jobs are charged by time, larger ones get a single quote.",
      },
      {
        title: "Agreeing a time",
        text: "We agree on a day and time. Several small jobs can be combined into one day.",
      },
      {
        title: "Repair",
        text: "We fill the damage, let it dry and sand it, so the surface becomes even.",
      },
      {
        title: "Painting and finishing",
        text: "We paint or touch up, clean up and go through the result with you.",
      },
    ],
  },
  table: {
    heading: "Typical repairs",
    intro: "The damage is similar from home to home. These are the repairs we do most often.",
    columns: ["Damage", "How we repair it", "Keep in mind"],
    rows: [
      {
        p: "Small holes (screws, wall plugs)",
        d: "Fill, sand and paint over.",
        h: "Paint on just one spot can differ in colour. We agree whether the whole wall should be painted.",
      },
      {
        p: "Deep and large holes",
        d: "Fill in several layers, then skim and sand so the surface is even.",
        h: "Large holes need drying time between the layers.",
      },
      {
        p: "Cracks",
        d: "Open up the crack, fill and skim so it cannot be seen.",
        h: "Repeated cracks can be caused by movement in the wall. Send photos.",
      },
      {
        p: "After door installation",
        d: "Fill and touch up edges, frame and trim, then paint.",
        h: "Agree the colour so it matches the rest of the room.",
      },
      {
        p: "Joints and edges",
        d: "Seal with acrylic and silicone at trim, windows and walls.",
        h: "Old sealant often has to be removed first.",
      },
      {
        p: "Small damage from moving",
        d: "Touch up scratches and scuffs.",
        h: "Often quickly done if several can be combined.",
      },
    ],
  },
  price: {
    heading: "What does a minor repair cost?",
    paragraphs: [
      "Small repairs are normally charged by time. Here are the prices most often used. All prices are in DKK incl. 25% VAT. Send photos and you get a price before we start.",
      "These factors matter most for the price:",
    ],
    priceList: [15, 16, 17, 2, 13, 14].map((index) => PRICES[index]),
    priceListAfter: 1,
    items: [
      "Number and size of the holes and damage.",
      "Whether the wall is to be painted afterwards, fully or partly.",
      "Height and access.",
      "How many small jobs can be combined into one day.",
    ],
    closing: (
      <>
        Send photos via the <Link to="/kontakt" className={link}>contact form</Link> and you get a reply within 24
        hours. The quote is free and non-binding.
      </>
    ),
  },
  context: {
    heading: "Repairs together with painting and move-out",
    paragraphs: [
      <>
        Many people combine the repairs with painting the room. If the apartment is to be handed back, you can read about our{" "}
        <Link to={p("/ydelser/maling-ved-fraflytning")} className={link}>move-out painting and restoration</Link>.
      </>,
      <>
        We work throughout Copenhagen and Zealand, including in{" "}
        <Link to={p("/maler-ballerup")} className={link}>Ballerup</Link>,{" "}
        <Link to={p("/maler-herlev")} className={link}>Herlev</Link>,{" "}
        <Link to={p("/maler-glostrup")} className={link}>Glostrup</Link>,{" "}
        <Link to={p("/maler-roskilde")} className={link}>Roskilde</Link>,{" "}
        <Link to={p("/maler-greve")} className={link}>Greve</Link> and{" "}
        <Link to={p("/maler-koebenhavn")} className={link}>Copenhagen</Link>.
      </>,
      <>
        If the damage is bigger, for example after water or damp, you can read about our{" "}
        <Link to={p("/ydelser/renovering")} className={link}>renovation</Link>. See also all our{" "}
        <Link to={p("/priser")} className={link}>prices</Link>.
      </>,
    ],
  },
  gallery: {
    heading: "Repairs and filling in practice",
    intro:
      "Photos from real jobs where we fill and smooth walls and ceilings before painting. Click a photo to see it full size.",
    photos: [
      { thumb: g1t, full: g1f, alt: "Painter filling the wall above a door in a hallway with a red float", caption: "Filling the wall above a door" },
      { thumb: g6t, full: g6f, alt: "Painter smoothing a wall with a red float in an apartment", caption: "Fine filling with a float" },
      { thumb: g7t, full: g7f, alt: "Painter filling along the ceiling cornice in an apartment", caption: "Filling along the cornice" },
      { thumb: g5t, full: g5f, alt: "Painter on a ladder smoothing a wall by the cornices and French doors", caption: "Smoothing a wall by the cornices" },
    ],
    labels: {
      open: (alt) => `Open photo: ${alt}`,
      close: "Close",
      prev: "Previous photo",
      next: "Next photo",
      counter: (current, total) => `${current} / ${total}`,
    },
  },
  faqs: [
    {
      q: "How do you repair holes in a wall?",
      a: "Small holes are filled with filler, sanded smooth and painted. Deep and large holes are filled in several layers so the surface holds. We can do it for you, so the result is even and cannot be seen.",
    },
    {
      q: "What does it cost to repair holes in a wall?",
      a: "It depends on the number and size. The hourly rate for repairing holes and cracks is 750 DKK incl. VAT. Send photos and you get a price in advance.",
    },
    {
      q: "Can you repair and paint after doors are fitted?",
      a: "Yes. We fill, touch up and paint edges, frames and trim, so the transition to the wall looks neat.",
    },
    {
      q: "Does the whole wall have to be painted after a repair?",
      a: "Often yes, if the wall is to look even. A single patch can be seen, especially in bright light or on older paint. We assess it and tell you what gives the best result.",
    },
    {
      q: "Can you take very small jobs?",
      a: "Yes, small jobs are welcome. It can be a good idea to combine several into one day.",
    },
    {
      q: "How soon can you come?",
      a: "It depends on how busy we are. Tell us when you need it and we reply within 24 hours.",
    },
    {
      q: "Can you repair holes before the apartment is handed back?",
      a: "Yes. Read more on the page about move-out painting and restoration.",
    },
  ],
  ctaTitle: "Do you have a hole or damage that needs to go?",
};

export default function ServiceRepairsEn() {
  return <ServicePageTemplate data={data} />;
}
