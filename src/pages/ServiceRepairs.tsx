import { Link } from "react-router-dom";
import ServicePageTemplate, { ServicePageData } from "@/components/ServicePageTemplate";
import { hreflangAlternates } from "@/lib/enRoutes";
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

const data: ServicePageData = {
  alternates: hreflangAlternates(PATH),
  path: PATH,
  name: "Mindre reparationer",
  serviceType: "Mindre reparationer og spartling i bolig",
  title: "Små reparationer – huller i vægge og lofter | MAN MALER",
  description: "Få en pris på reparation af huller i gipsvægge, puds og lofter. Send et foto med mål, og fortæl, om du også ønsker spartling og maling af hele fladen.",
  keywords:
    "reparation af huller i væg, spartling af huller i væg, reparation af dybe huller i væg, reparation af store huller i væg, mindre reparationer, reparation efter montering af dør, spartling af huller, småreparationer lejlighed",
  h1: "Reparation af huller i vægge og lofter",
  lead: "Et hul efter en skrue og en åbning i en gipsplade kræver forskelligt arbejde. Læg gerne en tommestok ved siden af skaden, når du tager billedet, så vi kan se størrelsen.",
  quote: { text: "Send et billede af skaden", to: "/kontakt?opgave=renovering" },
  more: [
    { to: "/ydelser/renovering", label: "Renovering af overflader" },
    { to: "/ydelser/maling-ved-fraflytning", label: "Maling ved fraflytning" },
    { to: "/priser", label: "Priser på malerarbejde" },
  ],
  guide: [
    {
      id: "gips",
      title: "Reparation af hul i gipsvæg eller gipsloft",
      paragraphs: [
        "Er der et lille hul efter en dyvel, eller mangler der et stykke af pladen? Oplys hullets bredde og højde, hvis du kender dem. Ved en skade i loftet hjælper det også at kende loftshøjden.",
        "Skriv, om du vil have skaden udbedret og gjort klar til maling, eller om tilbuddet også skal omfatte maling af hele væggen eller loftet.",
      ],
      to: "/kontakt?opgave=renovering",
      link: "Få tilbud på reparation af gips",
    },
    {
      title: "Hvad sidder der på væggen?",
      paragraphs: [
        "Er væggen malet direkte, eller er der filt, væv eller tapet? Tag et billede i lys fra siden. Det gør det lettere at se strukturen omkring skaden.",
      ],
    },
    {
      title: "Skal hele væggen males bagefter?",
      paragraphs: [
        "Farve, glans og struktur kan have ændret sig med tiden. Vi fortæller dig, hvis en lokal udbedring kan blive synlig, og hvad det vil koste at male hele fladen.",
      ],
    },
    {
      title: "Når håndværkeren er færdig",
      paragraphs: [
        "Har der været en elektriker eller en anden fagperson, så oplys gerne, om arbejdet er afsluttet, og om der fortsat skal være adgang til installationen.",
      ],
    },
  ],
  heroPoints: ["Små opgaver er velkomne", "Svar inden for 24 timer", "Dækker København og hele Sjælland"],
  image: { src: imgA, alt: "Maler spartler væg over dør i en entré med rød glittebrætte" },
  images: [
    { src: imgA, alt: "Maler spartler væg over dør i en entré med rød glittebrætte" },
    { src: imgB, alt: "Maler glitter væg med rød glittebrætte i en lejlighed" },
  ],
  imageHeading: "Små skader, pænt udført",
  imageParagraphs: [
    "Mindre reparationer er ofte det, der gør forskellen på en lejlighed, der ser færdig ud, og en, der ikke gør. Det kan være skruehuller, revner eller kanter, der er blevet ujævne.",
    "Vi vurderer, hvor meget der skal spartles, slibes og males. Farve og glans på resten af væggen har betydning for, hvor synlig overgangen bliver.",
  ],
  summary: {
    heading: "Kort fortalt",
    items: [
      "Huller, revner og småskader i vægge og lofter.",
      "Reparation og maling efter montering af døre, karme og lister.",
      "Du får en pris på forhånd, og små opgaver regnes efter tid.",
      "Kan samles med maling af hele rummet.",
    ],
  },
  intro: {
    heading: "En reparation i sidelys",
    paragraphs: [
      "Et skruehul ved vinduet kan se glat ud lige forfra. Når lyset falder langs væggen, kan man stadig se en kant eller en forskel i glans. Send gerne et billede fra siden og ét af hele væggen.",
    ],
  },
  relatedService: {
    heading: "Maling af døre og karme",
    description:
      "Trænger en gammel dør til ny maling? Vi sliber, udbedrer mindre skrammer og maler dørblad, kanter og karm. Du kan også få et tilbud på en enkelt dør.",
    photoTip:
      "Send et billede af hver side af døren og et nærbillede af karmen. Skriv gerne, hvor mange døre der skal males, og hvilken farve du ønsker.",
    linkLabel: "Send billeder og få et tilbud",
  },
  steps: {
    heading: "Sådan foregår en reparation",
    items: [
      {
        title: "Billeder og beskrivelse",
        text: "Send et par billeder og fortæl, hvor mange skader der er, og hvor de sidder.",
      },
      {
        title: "Pris på forhånd",
        text: "Du får en pris, før vi går i gang. Små opgaver regnes efter tid, større får et samlet tilbud.",
      },
      {
        title: "Aftale om tidspunkt",
        text: "Vi aftaler dag og tid. Flere små opgaver kan med fordel samles på én dag.",
      },
      {
        title: "Reparation",
        text: "Vi fylder og spartler skaden, lader det tørre og sliber, så overfladen bliver jævn.",
      },
      {
        title: "Maling og afslutning",
        text: "Vi maler eller retoucherer, rydder op og gennemgår resultatet med dig.",
      },
    ],
  },
  table: {
    heading: "Typiske reparationer",
    intro: "Skaderne ligner hinanden fra bolig til bolig. Her er dem, vi oftest reparerer.",
    columns: ["Skade", "Sådan reparerer vi", "Vær opmærksom på"],
    rows: [
      {
        p: "Små huller (skruer, dyvler)",
        d: "Fylder og spartler, sliber og maler over.",
        h: "Maling på kun én plet kan afvige i farve. Vi aftaler, om hele væggen skal males.",
      },
      {
        p: "Dybe og store huller",
        d: "Fylder i flere lag, spartler og sliber, så overfladen bliver jævn.",
        h: "Store huller kræver tørretid mellem lagene.",
      },
      {
        p: "Revner",
        d: "Åbner revnen, fylder og spartler, så den ikke kan ses.",
        h: "Gentagne revner kan skyldes bevægelser i væggen. Send billeder.",
      },
      {
        p: "Efter montering af dør",
        d: "Spartler og retoucherer kanter, karm og lister, og maler bagefter.",
        h: "Aftal farven, så den passer til resten af rummet.",
      },
      {
        p: "Fuger og kanter",
        d: "Fuger med acryl og silikone ved lister, vinduer og vægge.",
        h: "Gamle fuger skal ofte fjernes først.",
      },
      {
        p: "Småskader efter flytning",
        d: "Retoucherer skrammer og afskrabninger.",
        h: "Ofte hurtigt klaret, hvis flere kan samles.",
      },
    ],
  },
  price: {
    heading: "Hvad koster en mindre reparation?",
    paragraphs: [
      "Små reparationer regnes som udgangspunkt efter tid. Her er de priser, der oftest bruges. Alle priser er i DKK inkl. 25 % moms. Send billeder, så får du en pris, før vi går i gang.",
      "Disse forhold har størst betydning for prisen:",
    ],
    priceList: [15, 16, 17, 2, 13, 14].map((index) => PRICES[index]),
    priceListAfter: 1,
    items: [
      "Antal og størrelse på hullerne og skaderne.",
      "Om væggen skal males bagefter, helt eller delvist.",
      "Højde og adgang.",
      "Hvor mange små opgaver der kan samles på én dag.",
    ],
    closing: (
      <>
        Send billeder via <Link to="/kontakt" className={link}>kontaktformularen</Link>, så får du svar inden for 24
        timer. Tilbuddet er gratis og uforpligtende.
      </>
    ),
  },
  context: {
    heading: "Reparation sammen med maling og fraflytning",
    paragraphs: [
      <>
        Mange samler reparationerne med maling af rummet. Skal lejligheden afleveres, kan du læse om vores{" "}
        <Link to="/ydelser/maling-ved-fraflytning" className={link}>maling og istandsættelse ved fraflytning</Link>.
      </>,
      <>
        Vi arbejder i hele København og på Sjælland, blandt andet i{" "}
        <Link to="/maler-ballerup" className={link}>Ballerup</Link>,{" "}
        <Link to="/maler-herlev" className={link}>Herlev</Link>,{" "}
        <Link to="/maler-glostrup" className={link}>Glostrup</Link>,{" "}
        <Link to="/maler-roskilde" className={link}>Roskilde</Link>,{" "}
        <Link to="/maler-greve" className={link}>Greve</Link> og{" "}
        <Link to="/maler-koebenhavn" className={link}>København</Link>.
      </>,
      <>
        Er skaden større, for eksempel efter vand eller fugt, kan du læse om vores{" "}
        <Link to="/ydelser/renovering" className={link}>renovering</Link>. Se også alle vores{" "}
        <Link to="/priser" className={link}>priser</Link>.
      </>,
    ],
  },
  gallery: {
    heading: "Reparation og spartling i praksis",
    intro:
      "Billeder fra rigtige opgaver, hvor vi spartler og glitter vægge og lofter, før der males. Klik på et billede for at se det i stor størrelse.",
    photos: [
      { thumb: g1t, full: g1f, alt: "Maler spartler væg over dør i entré med rød glittebrætte", caption: "Spartling af væg over dør" },
      { thumb: g6t, full: g6f, alt: "Maler glitter væg med rød glittebrætte i en lejlighed", caption: "Finspartling med glittebrætte" },
      { thumb: g7t, full: g7f, alt: "Maler spartler langs stuklisten i loftet i en lejlighed", caption: "Spartling langs stuklisten" },
      { thumb: g5t, full: g5f, alt: "Maler på stige glitter væg ved stuklister og franske døre", caption: "Glitning af væg ved stuklister" },
    ],
    labels: {
      open: (alt) => `Åbn billede: ${alt}`,
      close: "Luk",
      prev: "Forrige billede",
      next: "Næste billede",
      counter: (current, total) => `${current} / ${total}`,
    },
  },
  faqs: [
    {
      q: "Kan I give en pris ud fra billeder?",
      a: "Vi kan ofte give en første vurdering. Hvis underlaget eller hullets dybde er uklart, beder vi om flere oplysninger, inden vi aftaler en fast pris.",
    },
    {
      q: "Hvordan reparerer man huller i væg?",
      a: "Vi ser først på væggens materiale og på, hvor dybt hullet er. Et skruehul kan ofte spartles og slibes, mens et større hul i gips kan kræve et nyt stykke plade. Vi afklarer også, hvor meget der skal males bagefter.",
    },
    {
      q: "Hvad koster reparation af huller i væg?",
      a: "Det afhænger af antal og størrelse. Timeprisen for reparation af huller og revner er 750 kr. inkl. moms. Send billeder, så får du en pris på forhånd.",
    },
    {
      q: "Kan I reparere og male efter montering af døre?",
      a: "Ja. Vi spartler, retoucherer og maler kanter, karme og lister, så overgangen til væggen bliver pæn.",
    },
    {
      q: "Skal hele væggen males efter en reparation?",
      a: "Ofte ja, hvis væggen skal se ensartet ud. En enkelt plet kan ses, især i lys eller på ældre maling. Vi vurderer det og siger, hvad der giver det bedste resultat.",
    },
    {
      q: "Kan I tage meget små opgaver?",
      a: "Ja, små opgaver er velkomne. Det kan være en god idé at samle flere på én dag.",
    },
    {
      q: "Hvor hurtigt kan I komme?",
      a: "Det afhænger af, hvor travlt vi har. Skriv, hvornår du har brug for det, så svarer vi inden for 24 timer.",
    },
    {
      q: "Kan I reparere huller, før lejligheden afleveres?",
      a: "Ja. Læs mere på siden om maling og istandsættelse ved fraflytning.",
    },
  ],
  ctaTitle: "Har du et hul eller en skade, der skal væk?",
};

export default function ServiceRepairs() {
  return <ServicePageTemplate data={data} />;
}
