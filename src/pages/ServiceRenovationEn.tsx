import { Link } from "react-router-dom";
import ServicePageTemplate, { ServicePageData, ServicePageLabels } from "@/components/ServicePageTemplate";
import { EN_ROUTES, hreflangAlternates, langPath } from "@/lib/enRoutes";
import renovationImg from "@/assets/renovation.webp";

const DA_PATH = "/ydelser/renovering";
const link = "text-primary hover:underline";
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
  faqHeading: () => "Frequently asked questions about renovation",
  citiesHeading: () => "Renovation in your area",
};

const data: ServicePageData = {
  lang: "en",
  labels: enLabels,
  alternates: hreflangAlternates(DA_PATH),
  path: EN_ROUTES[DA_PATH],
  name: "Renovation",
  serviceType: "Interior renovation of flats and houses",
  title: "Apartment and house renovation in Copenhagen | MAN MALER",
  description:
    "Renovating a home in Copenhagen or Zealand? Request a written quote for partitions, ceilings, flooring, doors, kitchens, bathrooms and painting.",
  keywords:
    "renovation, refurbishment, home renovation, painting company renovation, water damage painting, mould treatment, ceiling renovation, apartment renovation",
  breadcrumb: [{ name: "Home", to: "/" }, { name: "Renovation" }],
  h1: "Renovation and refurbishment in Copenhagen and Zealand",
  lead:
    "From adding a room to renovating a whole apartment, we can include partitions, ceilings, floors, doors, kitchens, bathrooms and painting in one written quote.",
  quote: { text: "Get a renovation quote", to: "/kontakt?opgave=renovering" },
  heroPoints: ["Free, non-binding quote", "Reply within 24 hours", "Covering Copenhagen and all of Zealand"],
  image: {
    src: renovationImg,
    alt: "Renovation and refurbishment of surfaces in a home",
  },
  imageHeading: "Planning a new room",
  imageParagraphs: [
    "Adding a bedroom or home office? Show us where you want the wall and door, which floors to keep and how you want the finished room to look.",
    "We agree the scope of each trade in advance. Electrical and plumbing work that requires authorisation must be carried out by authorised companies.",
  ],
  intro: {
    heading: "What do renovation and refurbishment include?",
    paragraphs: [
      "For a full refurbishment, send a floor plan if available, your preferred dates and a short list of changes for each room.",
      "We install plasterboard walls and ceilings, fit doors and skirting boards, lay floors, sand timber flooring and prepare walls for paint.",
      "For a kitchen or bathroom renovation, tell us which units and fixtures should stay and whether the layout is changing.",
    ],
  },
  steps: {
    heading: "How a renovation works with us",
    items: [
      {
        title: "Inspection and clarification",
        text: "We go through the home, assess the surfaces and work out what is the cause and what is the symptom, for example with damp and mould.",
      },
      {
        title: "Plan and order of work",
        text: "You get a written quote and a plan that places our part in relation to other tradespeople and any insurance cases.",
      },
      {
        title: "Covering and stripping",
        text: "Floors, furniture and fittings are protected. Loose wallpaper, flaking paint and defective surfaces are removed.",
      },
      {
        title: "Repair and preparation",
        text: "Cracks and holes are repaired, surfaces are filled and sanded, and we prime where the surface needs it. Surfaces with mould are treated once the cause has been fixed.",
      },
      {
        title: "Painting and finish",
        text: "Ceiling first, then walls and finally woodwork. Normally two coats for a covering, even surface.",
      },
      {
        title: "Handover",
        text: "The covering is removed, the home is cleared, and we go through the result with you.",
      },
    ],
  },
  table: {
    heading: "Typical renovation jobs and what they require",
    intro:
      "Many renovations are about more than paint. Here is an overview of the jobs we solve most often and what to keep in mind.",
    columns: ["Job", "What it involves", "Keep in mind"],
    rows: [
      {
        p: "Complete refurbishment",
        d: "Partitions, ceilings, flooring, doors and painting throughout the home, as agreed in your quote.",
        h: "Agree the order with other tradespeople, so paint is not spoiled by the work that follows.",
      },
      {
        p: "Water damage",
        d: "Cleaning and painting of the affected surfaces once the damage has been fixed and the surface is dry.",
        h: "The source must be found and stopped, and drying is done by specialists. Contact the insurer before the work starts.",
      },
      {
        p: "Mould",
        d: "Treatment of the surface, cleaning and painting with a mould-inhibiting paint.",
        h: "The cause, often moisture or poor ventilation, must be solved, or the mould will come back. Extensive mould should be assessed by a specialist.",
      },
      {
        p: "Ceilings",
        d: "Repair of cracks and joints, filling and painting. Removal of old wallpaper if needed.",
        h: "Damp stains from the roof or the floor above must be clarified before painting.",
      },
      {
        p: "Floors",
        d: "Sanding and treatment of wood and plank floors with lacquer, oil or paint.",
        h: "Floor work is planned before the walls are painted, and the floor is protected during the other work.",
      },
      {
        p: "Wet rooms",
        d: "Painting with wet-room paint on the surfaces that are not tiled.",
        h: "We agree the scope of each trade before work starts, including any parts that require authorisation.",
      },
      {
        p: "After energy renovation",
        d: "Filling, repair and painting after new windows, extra insulation or new ceilings.",
        h: "Painting should wait until filler and render are dry and cured.",
      },
    ],
  },
  price: {
    heading: "What affects the price of renovation?",
    paragraphs: [
      "A renovation price depends on changes to the layout, existing floors and walls, access and the materials you choose.",
      "We consider the following when preparing your written quote.",
    ],
    items: [
      "The scope: one room, several rooms or the whole home.",
      "The condition of the surface: cracks, holes, flaking and old wallpaper.",
      "Damp and mould damage, and whether the cause has been fixed.",
      "Number of surfaces and details: ceilings, trim, doors and woodwork.",
      "Coordination with other tradespeople and the order of work.",
      "Access, for example a floor without a lift or limited parking.",
    ],
    closing: (
      <>
        Send your postcode and photos for a first assessment using the{" "}
        <Link to="/kontakt?opgave=renovering" className={link}>contact form</Link>, and we will reply within 24 hours.
      </>
    ),
  },
  context: {
    heading: "Renovation of apartments, houses and basements",
    paragraphs: [
      <>
        Older houses make the greatest demands on the preparation. Villas and terraced houses from the mid-1900s, which we
        often see in <Link to={p("/maler-rodovre")} className={link}>Rødovre</Link> and{" "}
        <Link to={p("/maler-hvidovre")} className={link}>Hvidovre</Link>, often have several layers of paint, old render and
        damp in the basement. In apartment buildings in <Link to={p("/maler-frederiksberg")} className={link}>Frederiksberg</Link> it
        is the stucco ceilings, panels and wallpaper that need care.
      </>,
      <>
        Damp in basements and utility rooms is a recurring theme, which you can read more about under{" "}
        <Link to={p("/maler-hedehusene")} className={link}>Hedehusene</Link>. Close to the coast, as in{" "}
        <Link to={p("/maler-greve")} className={link}>Greve</Link>, the humidity is higher, and that puts extra demands on
        paint in the kitchen and bathroom.
      </>,
      <>
        If the home is being made ready for sale or rental, a targeted refurbishment can make a big difference. Read
        more about getting a home ready for sale under <Link to={p("/maler-taastrup")} className={link}>Taastrup</Link> and about
        move-out under <Link to={p("/ydelser/maling-ved-fraflytning")} className={link}>move-out painting</Link>. When the renovation is finished, the house can also
        get a new <Link to={p("/ydelser/facademaling")} className={link}>facade</Link>, or you can see how we work
        with <Link to={p("/ydelser/indendoers-maling")} className={link}>interior painting</Link>.
      </>,
    ],
  },
  faqs: [
    {
      q: "Can you handle a whole renovation?",
      a: "Yes. Tell us what to change in each room. We can combine the agreed work in one quote and specify any items to be agreed separately with other trades.",
    },
    {
      q: "What do you do about water damage?",
      a: "We do the painting once the damage has been fixed and the surface is dry: cleaning, filling and painting. The source of the damage must be found and stopped first, and drying is done by specialists. Always contact the insurer before the work starts.",
    },
    {
      q: "Can mould be painted over?",
      a: "No. Mould must be treated, and the cause, typically moisture or poor ventilation, must be solved first. Then the surface is cleaned and we paint with a mould-inhibiting paint. Extensive mould should be assessed by a specialist.",
    },
    {
      q: "Do I have to move out while the home is renovated?",
      a: "For smaller jobs you can often stay. For larger renovations where several rooms are affected and there is dust and filling, we recommend moving out of the affected rooms for the period. It gives a better result and a shorter job.",
    },
    {
      q: "How long does a renovation take?",
      a: "It depends on the scope. A single ceiling can be done in a few days, while a complete refurbishment of a home takes longer, not least because of the drying time for filler and paint. The schedule is stated in the quote.",
    },
    {
      q: "What does a renovation cost?",
      a: "The price depends on the scope, the condition of the surfaces, any damp and mould damage and coordination with other tradespeople. We inspect and give a free, non-binding quote, allowing for unforeseen damage.",
    },
    {
      q: "Can you paint after an energy renovation?",
      a: "Yes. After new windows, extra insulation or new ceilings, there is often filling and painting left to do. We do it once the surface is dry and cured.",
    },
  ],
  ctaTitle: "Ready to have your home renovated?",
};

export default function ServiceRenovationEn() {
  return <ServicePageTemplate data={data} />;
}
