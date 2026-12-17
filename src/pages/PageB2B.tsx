import { useEffect } from "react";
import { langPath } from "@/lib/enRoutes";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ServicePageTemplate, { ServicePageData, ServicePageLabels } from "@/components/ServicePageTemplate";
import { useI18n } from "@/lib/i18n";
import { B2B_PAGE_PATH, B2B_PAGE_PATH_EN } from "@/lib/cities";
import hallwayImg from "@/assets/b2b-team-hallway.webp";
import paintedWallImg from "@/assets/b2b-painted-wall.webp";

import g1t from "@/assets/b2b-gallery-1-t.webp";
import g1f from "@/assets/b2b-gallery-1-f.webp";
import g2t from "@/assets/b2b-gallery-2-t.webp";
import g2f from "@/assets/b2b-gallery-2-f.webp";
import g3t from "@/assets/b2b-gallery-3-t.webp";
import g3f from "@/assets/b2b-gallery-3-f.webp";
import g4t from "@/assets/b2b-gallery-4-t.webp";
import g4f from "@/assets/b2b-gallery-4-f.webp";
import g5t from "@/assets/b2b-gallery-5-t.webp";
import g5f from "@/assets/b2b-gallery-5-f.webp";
import g6t from "@/assets/b2b-gallery-6-t.webp";
import g6f from "@/assets/b2b-gallery-6-f.webp";
import g7t from "@/assets/b2b-gallery-7-t.webp";
import g7f from "@/assets/b2b-gallery-7-f.webp";

const link = "text-primary hover:underline";

const ORIGIN = "https://manmaler.dk";
const alternates = [
  { hreflang: "da", href: `${ORIGIN}${B2B_PAGE_PATH}` },
  { hreflang: "en", href: `${ORIGIN}${B2B_PAGE_PATH_EN}` },
  { hreflang: "x-default", href: `${ORIGIN}${B2B_PAGE_PATH}` },
];

const daData: ServicePageData = {
  lang: "da",
  alternates,
  path: "/b2b",
  name: "Leje af malere til firmaer",
  serviceType: "Udlejning af malere og malerhold til firmaer og entreprenører",
  title: "Leje af malere og malerentreprise på Sjælland – MAN MALER",
  description: "Mangler I en maler eller et helt hold? Send arbejdssted, periode og opgavetype. Vi afklarer bemanding og ansvar for jeres malerarbejde.",
  keywords:
    "leje af malere, malere til leje, udlejning af malere, underentreprenør maler, maler til entreprenører, malerhold, malerhjælp til firmaer, b2b maler",
  breadcrumb: [{ name: "Forside", to: "/" }, { name: "B2B" }],
  h1: "Leje af malere til firmaer og entreprenører",
  lead: "Mangler I ekstra hænder i en periode, eller vil I have et samlet tilbud på malerarbejdet? Vi aftaler på forhånd, hvem der planlægger opgaven, og hvem der står for materialerne.",
  quote: { text: "Forespørg om bemanding", to: "/kontakt?opgave=b2b" },
  more: [
    { to: "/ydelser/erhvervsmaling", label: "Erhvervsmaling" },
    { to: "/ydelser/maler-aften-weekend", label: "Aften og weekend" },
    { to: "/om-os", label: "Om MAN MALER" },
  ],
  guide: [
    {
      title: "En maler eller et hold",
      paragraphs: [
        "Send byggepladsens postnummer, forventet opstart og varighed. Skriv gerne, hvilke behandlinger der skal udføres, og hvor mange rum der er klar til opstart.",
      ],
    },
    {
      title: "En samlet malerentreprise",
      paragraphs: [
        "Har I en arbejdsbeskrivelse, tegninger eller en mængdeliste, så send det relevante materiale. Vi gennemgår flader, grænseflader til andre fag og krav til aflevering.",
      ],
    },
    {
      title: "Før vi bekræfter en aftale",
      paragraphs: [
        "Vi afklarer adgang, arbejdstider, kontaktperson og eventuelle ændringer i tidsplanen. Derefter kan vi tage stilling til bemanding og pris.",
      ],
    },
  ],
  heroPoints: ["Malere til rådighed efter behov", "Svar inden for 24 timer", "Dækker København og hele Sjælland"],
  image: {
    src: hallwayImg,
    alt: "To malere i en entré, klar til at gå i gang med istandsættelsen",
  },
  images: [
    { src: hallwayImg, alt: "To malere i en entré, klar til at gå i gang med istandsættelsen" },
    { src: paintedWallImg, alt: "Maler ved en nymalet væg med stuklister i en lejlighed" },
  ],
  imageHeading: "Flere malere, når I har brug for dem",
  imageParagraphs: [
    "Har I flere opgaver, end jeres egne folk kan nå, eller mangler I en maler i en periode? Så kan vi stille en eller flere malere til rådighed.",
    "Vi aftaler på forhånd, hvor mange malere I har brug for, hvor længe, og hvem der er jeres kontaktperson hos os. Så ved I, hvad der sker, og hvornår.",
  ],
  summary: {
    heading: "Kort fortalt",
    items: [
      "Vi stiller malere til rådighed for firmaer og entreprenører, enkeltvis eller som hold.",
      "Vi kan også tage et helt malerarbejde som underentreprenør.",
      "I har en fast kontaktperson og aftaler antal malere og periode på forhånd.",
      "Arbejdet kan ligge uden for åbningstid, i weekenden eller i etaper.",
    ],
  },
  intro: {
    heading: "Hvornår lejer firmaer malere hos os?",
    paragraphs: [
      "Det sker typisk, når en entreprenør eller et byggefirma har en travl periode, en stram deadline eller mangler malere til en bestemt opgave. I kan leje en enkelt maler eller et hold, i få dage eller i længere tid.",
      <>
        Vi kan også tage hele malerarbejdet som underentreprenør, så I får én samlet aftale. Ejendomsadministratorer og
        boligforeninger bruger os både til enkeltopgaver og løbende vedligeholdelse. Har I brug for malerarbejde i egne
        lokaler, kan du læse om vores <Link to="/ydelser/erhvervsmaling" className={link}>erhvervsmaling</Link>.
      </>,
      "Fælles for alle er, at I skal kunne regne med, at malerne møder op, kender faget og kan arbejde sammen med jeres øvrige håndværkere.",
    ],
  },
  steps: {
    heading: "Sådan lejer I malere",
    items: [
      {
        title: "Henvendelse",
        text: "Fortæl, hvor mange malere I har brug for, til hvilken opgave, hvor og hvornår. Billeder, tegninger og mål hjælper.",
      },
      {
        title: "Afklaring",
        text: "Vi taler opgaven igennem, afklarer krav til materialer, adgang og arbejdstider, og udpeger jeres faste kontaktperson.",
      },
      {
        title: "Aftale",
        text: "I får en skriftlig aftale med antal malere, periode og startdato. Ved et helt malerarbejde får I et tilbud med omfang og tidsplan.",
      },
      {
        title: "Udførelse",
        text: "Malerne møder op efter aftalen. Vi holder jer opdateret og tilpasser, hvis behovet ændrer sig.",
      },
      {
        title: "Afslutning og opfølgning",
        text: "Når opgaven er slut, gennemgår vi forløbet med jer og aftaler, hvis I får brug for malere igen.",
      },
    ],
  },
  table: {
    heading: "Samarbejdsformer",
    intro: "Ikke to firmaer har samme behov. Her er de former, vi oftest aftaler, og hvem de passer til.",
    columns: ["Form", "Sådan fungerer det", "Passer til"],
    rows: [
      {
        p: "En enkelt maler",
        d: "En erfaren maler til rådighed i en periode.",
        h: "Entreprenører med spidsbelastning eller en bestemt opgave.",
      },
      {
        p: "Malerhold",
        d: "Flere malere, der arbejder sammen på samme projekt.",
        h: "Større opgaver med stram tidsplan.",
      },
      {
        p: "Underentreprise",
        d: "Vi tager hele malerarbejdet og koordinerer med jeres øvrige fag.",
        h: "Entreprenører, byggefirmaer og rådgivere.",
      },
      {
        p: "Flere lokationer",
        d: "Samlet aftale og samme kvalitet på alle adresser.",
        h: "Kæder, filialer og virksomheder med flere afdelinger.",
      },
      {
        p: "Løbende vedligeholdelse",
        d: "Fast aftale om løbende malerarbejde, så lokalerne holdes i stand.",
        h: "Ejendomme, institutioner og boligforeninger.",
      },
    ],
  },
  price: {
    heading: "Det skal vi bruge for at give en aftale",
    paragraphs: [
      "Jo mere vi ved, jo hurtigere kan vi svare. I behøver ikke have alt klar, men disse oplysninger hjælper:",
    ],
    items: [
      "Hvor mange malere I har brug for, og til hvilken opgave.",
      "Adresse eller adresser, og typen af lokale eller byggeplads.",
      "Ønsket startdato og periode, og om arbejdet skal ske uden for åbningstid.",
      "Særlige krav, for eksempel adgangsregler, sikkerhed eller materialer.",
      "Billeder, tegninger eller en kort beskrivelse af opgaven.",
      "Navn og telefonnummer på en kontaktperson hos jer.",
    ],
    closing: (
      <>
        Brug <Link to="/kontakt?opgave=b2b" className={link}>formularen til erhverv</Link> til en kort beskrivelse og billeder.
        Send tegninger i PDF-format til <a className={link} href="mailto:info@manmaler.dk">info@manmaler.dk</a>.
      </>
    ),
  },
  context: {
    heading: "Erfaring på tværs af brancher og områder",
    paragraphs: [
      <>
        Vi har skrevet om, hvordan vi løser erhvervsopgaver lokalt: kontorer og brandfarver i{" "}
        <Link to="/maler-ballerup" className={link}>Ballerup</Link>, butikker og kæder i{" "}
        <Link to="/maler-herlev" className={link}>Herlev</Link>, institutioner og industri i{" "}
        <Link to="/maler-naestved" className={link}>Næstved</Link>, sundhedssektoren i{" "}
        <Link to="/maler-glostrup" className={link}>Glostrup</Link> og erhverv nær DTU i{" "}
        <Link to="/maler-lyngby" className={link}>Lyngby</Link>.
      </>,
      <>
        Til større ejendomme og foreninger kan du læse om forløbet i{" "}
        <Link to="/maler-brondby" className={link}>Brøndby</Link>, og om erhvervsområderne i{" "}
        <Link to="/maler-taastrup" className={link}>Taastrup</Link> og{" "}
        <Link to="/maler-albertslund" className={link}>Albertslund</Link>.
      </>,
      <>
        Udover malerarbejde i selve lokalerne udfører vi også <Link to="/ydelser/facademaling" className={link}>facademaling</Link>,{" "}
        <Link to="/ydelser/indendoers-maling" className={link}>indvendig maling</Link> og{" "}
        <Link to="/ydelser/renovering" className={link}>renovering</Link>, så I kan samle opgaverne hos én maler.
      </>,
    ],
  },
  faqs: [
    {
      q: "Kan I dele arbejdet op i etaper?",
      a: "Ja, det kan vi aftale ud fra jeres byggeplan. Angiv gerne, hvornår hver etape er klar, og hvem der godkender afleveringen.",
    },
    {
      q: "Kan vi leje malere fra jer?",
      a: "Ja. Vi stiller malere til rådighed for firmaer og entreprenører, enkeltvis eller som hold. Fortæl, hvor mange I har brug for og i hvilken periode, så vender vi tilbage inden for 24 timer.",
    },
    {
      q: "Kan I levere et helt hold malere?",
      a: "Ja. Fortæl os om opgaven og tidsplanen, så aftaler vi, hvor mange malere der skal til.",
    },
    {
      q: "Arbejder I som underentreprenør for andre firmaer?",
      a: "Ja. Vi indgår gerne som underentreprenør eller specialist i større projekter og koordinerer med jeres øvrige fag. Fortæl os om omfang og tidsplan, så vender vi tilbage.",
    },
    {
      q: "Kan vi få en fast kontaktperson?",
      a: "Ja. I får en fast kontaktperson hos os fra første henvendelse til opgaven er slut, så I ikke skal forklare opgaven flere gange.",
    },
    {
      q: "Tilbyder I løbende vedligeholdelse eller rammeaftaler?",
      a: "Ja, mange virksomheder og ejendomme har glæde af en fast aftale om løbende malerarbejde. Kontakt os, så finder vi en model, der passer til jeres behov.",
    },
    {
      q: "Kan arbejdet foregå uden for åbningstid?",
      a: "Ja. Vi planlægger gerne arbejdet om aftenen, i weekenden eller i etaper, så driften kan fortsætte.",
    },
    {
      q: "Hvordan kommer vi i gang?",
      a: "Send antal malere, adresse og ønsket periode via kontaktformularen, eller ring til os. Ved større opgaver besigtiger vi først. Tilbuddet er gratis og uforpligtende.",
    },
    {
      q: "Hvilke områder dækker I?",
      a: "Vi dækker København og hele Sjælland.",
    },
  ],
  gallery: {
    heading: "Fra vores projekter: arbejdet bag et flot resultat",
    intro: "Billeder fra rigtige opgaver, hvor vi fjerner tapet, spartler og glitter vægge og lofter, før der males. Klik på et billede for at se det i stor størrelse.",
    photos: [
    { thumb: g1t, full: g1f, alt: "Maler spartler væg over dør i entré med rød glittebrætte", caption: "Maler på stige spartler væg i entré" },
    { thumb: g2t, full: g2f, alt: "Maler fjerner gammel tapet i entré i en lejlighed", caption: "Maler fjerner gammel tapet i entré" },
    { thumb: g3t, full: g3f, alt: "Maler river tapetbaner af væggen i en entré med afdækket gulv", caption: "Tapetfjernelse med afdækket gulv" },
    { thumb: g4t, full: g4f, alt: "Maler trækker gammel tapet af væggen før maling og spartling", caption: "Gammel tapet fjernes før spartling" },
    { thumb: g5t, full: g5f, alt: "Maler på stige glitter væg ved stuklister og franske døre i en lejlighed", caption: "Glitning af væg ved stuklister" },
    { thumb: g6t, full: g6f, alt: "Maler glitter væg med rød glittebrætte i en lejlighed", caption: "Finspartling med glittebrætte" },
    { thumb: g7t, full: g7f, alt: "Maler spartler langs stuklisten i loftet i en lejlighed i København", caption: "Spartling langs stuklisten i loftet" },
  ],
    labels: {
    open: (alt) => `Åbn billede: ${alt}`,
    close: "Luk",
    prev: "Forrige billede",
    next: "Næste billede",
    counter: (current, total) => `${current} / ${total}`,
  },
  },
  ctaTitle: "Skal vi tale om jeres opgave?",
};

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
  faqHeading: () => "Frequently asked questions about hiring painters",
  citiesHeading: () => "Painters for hire in your area",
};

const enData: ServicePageData = {
  lang: "en",
  labels: enLabels,
  alternates,
  path: "/en/b2b",
  name: "Painters for hire",
  serviceType: "Painters and painting teams for hire to businesses and contractors",
  title: "Hire painters for businesses & contractors – MAN MALER",
  description:
    "Need more painters? MAN MALER provides experienced painters and painting teams to contractors and businesses. One contact person and a reply within 24 hours.",
  keywords:
    "painters for hire, hire painters, painting subcontractor, painters for contractors, painting team, painter Copenhagen, b2b painter, painter Zealand",
  breadcrumb: [{ name: "Home", to: "/" }, { name: "B2B" }],
  h1: "Painters for hire for businesses and contractors",
  lead:
    "Short of hands on a job? We provide experienced painters, one at a time or as a team, so your project can keep moving. One contact person and a reply within 24 hours.",
  heroPoints: ["Painters available as you need them", "Reply within 24 hours", "Covering Copenhagen and all of Zealand"],
  image: {
    src: hallwayImg,
    alt: "Two painters in a hallway, ready to start the refurbishment",
  },
  images: [
    { src: hallwayImg, alt: "Two painters in a hallway, ready to start the refurbishment" },
    { src: paintedWallImg, alt: "Painter next to a freshly painted wall with a decorative cornice in an apartment" },
  ],
  imageHeading: "More painters when you need them",
  imageParagraphs: [
    "Do you have more work than your own people can handle, or do you need a painter for a period? Then we can make one or more painters available.",
    "We agree in advance how many painters you need, for how long, and who your contact person is on our side. That way you know what happens and when.",
  ],
  summary: {
    heading: "In short",
    items: [
      "We provide painters to businesses and contractors, one at a time or as a team.",
      "We can also take on a whole painting job as a subcontractor.",
      "You have one contact person and agree the number of painters and the period in advance.",
      "Work can take place outside opening hours, at weekends or in phases.",
    ],
  },
  intro: {
    heading: "When do businesses hire painters from us?",
    paragraphs: [
      "It typically happens when a contractor or building company has a busy period, a tight deadline or lacks painters for a specific job. You can hire a single painter or a team, for a few days or for longer.",
      <>
        We can also take on the whole painting job as a subcontractor, so you get one single agreement. Property
        administrators and housing associations use us for both one-off jobs and ongoing maintenance. If you need
        painting in your own premises, you can read about our{" "}
        <Link to={langPath("/ydelser/erhvervsmaling", "en")} className={link}>commercial painting</Link>.
      </>,
      "What all of them have in common is that you need to be able to count on the painters turning up, knowing the trade and working alongside your other trades.",
    ],
  },
  steps: {
    heading: "How to hire painters",
    items: [
      {
        title: "Enquiry",
        text: "Tell us how many painters you need, for which job, where and when. Photos, drawings and measurements help.",
      },
      {
        title: "Clarification",
        text: "We talk through the job, clarify requirements for materials, access and working hours, and appoint your permanent contact person.",
      },
      {
        title: "Agreement",
        text: "You get a written agreement with the number of painters, the period and the start date. For a whole painting job you get a quote with scope and schedule.",
      },
      {
        title: "Execution",
        text: "The painters turn up as agreed. We keep you updated and adjust if your needs change.",
      },
      {
        title: "Wrap-up and follow-up",
        text: "When the job is finished we go through it with you and agree what happens if you need painters again.",
      },
    ],
  },
  table: {
    heading: "Ways of working together",
    intro: "No two companies have the same needs. Here are the arrangements we agree most often, and who they suit.",
    columns: ["Arrangement", "How it works", "Suits"],
    rows: [
      {
        p: "One painter",
        d: "An experienced painter available for a period.",
        h: "Contractors with a peak load or a specific job.",
      },
      {
        p: "Painting team",
        d: "Several painters working together on the same project.",
        h: "Larger jobs with a tight schedule.",
      },
      {
        p: "Subcontracting",
        d: "We take the whole painting job and coordinate with your other trades.",
        h: "Contractors, building companies and advisers.",
      },
      {
        p: "Multiple locations",
        d: "One agreement and the same quality at every address.",
        h: "Chains, branches and companies with several departments.",
      },
      {
        p: "Ongoing maintenance",
        d: "A standing agreement for ongoing painting so the premises are kept in good order.",
        h: "Properties, institutions and housing associations.",
      },
    ],
  },
  price: {
    heading: "What we need to give you an agreement",
    paragraphs: [
      "The more we know, the faster we can reply. You do not need to have everything ready, but this information helps:",
    ],
    items: [
      "How many painters you need and for which job.",
      "Address or addresses, and the type of premises or building site.",
      "Preferred start date and period, and whether the work must take place outside opening hours.",
      "Special requirements, for example access rules, safety or materials.",
      "Photos, drawings or a short description of the job.",
      "Name and phone number of a contact person on your side.",
    ],
    closing: (
      <>
        Send it through the <Link to="/kontakt?opgave=b2b" className={link}>contact form</Link> and we will reply within
        24 hours. The quote is always free and non-binding.
      </>
    ),
  },
  context: {
    heading: "Experience across industries and areas",
    paragraphs: [
      <>
        We have written about how we handle commercial jobs locally: offices and brand colours in{" "}
        <Link to={langPath("/maler-ballerup", "en")} className={link}>Ballerup</Link>, shops and chains in{" "}
        <Link to={langPath("/maler-herlev", "en")} className={link}>Herlev</Link>, institutions and industry in{" "}
        <Link to={langPath("/maler-naestved", "en")} className={link}>Næstved</Link>, the healthcare sector in{" "}
        <Link to={langPath("/maler-glostrup", "en")} className={link}>Glostrup</Link> and business near DTU in{" "}
        <Link to={langPath("/maler-lyngby", "en")} className={link}>Lyngby</Link>.
      </>,
      <>
        For larger properties and associations, read about the process in{" "}
        <Link to={langPath("/maler-brondby", "en")} className={link}>Brøndby</Link>, and about the business areas in{" "}
        <Link to={langPath("/maler-taastrup", "en")} className={link}>Taastrup</Link> and{" "}
        <Link to={langPath("/maler-albertslund", "en")} className={link}>Albertslund</Link>.
      </>,
      <>
        Besides painting inside the premises we also do <Link to={langPath("/ydelser/facademaling", "en")} className={link}>facade painting</Link>,{" "}
        <Link to={langPath("/ydelser/indendoers-maling", "en")} className={link}>interior painting</Link> and{" "}
        <Link to={langPath("/ydelser/renovering", "en")} className={link}>renovation</Link>, so you can keep everything with one painter.
      </>,
    ],
  },
  faqs: [
    {
      q: "Can we hire painters from you?",
      a: "Yes. We provide painters to businesses and contractors, one at a time or as a team. Tell us how many you need and for what period, and we will reply within 24 hours.",
    },
    {
      q: "Can you provide a whole team of painters?",
      a: "Yes. Tell us about the job and the schedule and we will agree how many painters are needed.",
    },
    {
      q: "Do you work as a subcontractor for other companies?",
      a: "Yes. We are happy to join as a subcontractor or specialist on larger projects and coordinate with your other trades. Tell us the scope and schedule and we will get back to you.",
    },
    {
      q: "Can we have a permanent contact person?",
      a: "Yes. You get one contact person on our side from the first enquiry until the job is finished, so you do not have to explain the job more than once.",
    },
    {
      q: "Do you offer ongoing maintenance or framework agreements?",
      a: "Yes, many businesses and properties benefit from a standing agreement for ongoing painting. Contact us and we will find a model that suits your needs.",
    },
    {
      q: "Can the work take place outside opening hours?",
      a: "Yes. We are happy to plan the work in the evening, at weekends or in phases so operations can continue.",
    },
    {
      q: "How do we get started?",
      a: "Send the number of painters, the address and the period you need through the contact form, or call us. For larger jobs we visit first. The quote is free and non-binding.",
    },
    {
      q: "Which areas do you cover?",
      a: "We cover Copenhagen and all of Zealand.",
    },
  ],
  gallery: {
    heading: "From our projects: the work behind a great result",
    intro: "Photos from real jobs where we remove wallpaper, fill and smooth walls and ceilings before painting. Click a photo to view it full size.",
    photos: [
    { thumb: g1t, full: g1f, alt: "Painter skim-coating a wall above a door in a hallway with a red float", caption: "Painter on a ladder filling a hallway wall" },
    { thumb: g2t, full: g2f, alt: "Painter removing old wallpaper in an apartment hallway", caption: "Removing old wallpaper in a hallway" },
    { thumb: g3t, full: g3f, alt: "Painter pulling strips of wallpaper off a hallway wall with the floor protected", caption: "Wallpaper removal with the floor protected" },
    { thumb: g4t, full: g4f, alt: "Painter peeling old wallpaper off the wall before skim-coating and painting", caption: "Old wallpaper removed before filling" },
    { thumb: g5t, full: g5f, alt: "Painter on a ladder smoothing a wall next to a decorative cornice and French doors", caption: "Smoothing a wall by the cornice" },
    { thumb: g6t, full: g6f, alt: "Painter smoothing a wall with a red float in an apartment", caption: "Fine filling with a float" },
    { thumb: g7t, full: g7f, alt: "Painter filling along the cornice at the ceiling of a Copenhagen apartment", caption: "Filling along the ceiling cornice" },
  ],
    labels: {
    open: (alt) => `Open photo: ${alt}`,
    close: "Close",
    prev: "Previous photo",
    next: "Next photo",
    counter: (current, total) => `${current} / ${total}`,
  },
  },
  ctaTitle: "Shall we talk about your project?",
};

export default function PageB2B() {
  const { lang } = useI18n();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const englishRoute = pathname.startsWith("/en/");

  useEffect(() => {
    if (lang === "en" && !englishRoute) navigate(B2B_PAGE_PATH_EN, { replace: true });
    if (lang === "da" && englishRoute) navigate(B2B_PAGE_PATH, { replace: true });
  }, [lang, englishRoute, navigate]);

  return <ServicePageTemplate data={englishRoute ? enData : daData} />;
}
