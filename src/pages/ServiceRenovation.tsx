import { Link } from "react-router-dom";
import { hreflangAlternates } from "@/lib/enRoutes";
import ServicePageTemplate, { ServicePageData } from "@/components/ServicePageTemplate";
import renovationImg from "@/assets/renovation.webp";

const link = "text-primary hover:underline";
const quote = "/kontakt?opgave=renovering";
const path = "/ydelser/renovering";

const data: ServicePageData = {
  alternates: hreflangAlternates(path),
  path,
  name: "Renovering",
  serviceType: "Indvendig renovering af lejligheder og huse",
  title: "Renovering og istandsættelse i København | MAN MALER",
  description: "Få ét tilbud på indvendig renovering af din lejlighed eller dit hus i København. Vi kan samle gipsvægge, gulve, døre, reparationer og maling i samme opgave.",
  keywords: "boligrenovering, renovering af lejlighed, indvendig renovering af hus, gipsvægge, gulvlægning",
  h1: "Renovering af lejligheder og huse i København",
  lead: "Skal stuen deles i to, køkkenet skiftes eller hele boligen sættes i stand før indflytning? Hos MAN MALER kan du få ét samlet tilbud på din renovering. Send billeder af rummene, og fortæl, hvad du vil ændre.",
  quote: { text: "Få tilbud på renovering", to: quote },
  heroPoints: ["Gratis og uforpligtende tilbud", "Ét tilbud på flere opgaver", "København og hele Sjælland"],
  image: {
    src: renovationImg,
    alt: "Renovering og istandsættelse af overflader i en bolig",
  },
  imageHeading: "Fra en ny skillevæg til en hel bolig",
  imageParagraphs: [
    "En ekstra væg i stuen kan give plads til et børneværelse eller hjemmekontor. Men hvor skal døren sidde, og hvordan skal gulv og fodlister møde den nye væg?",
    "Vi gennemgår de valg med dig, så du kan få en pris på det færdige rum. Har du allerede en plantegning, kan du markere den nye væg og sende tegningen sammen med et billede af rummet.",
  ],
  intro: {
    heading: "Renovering og istandsættelse i København",
    paragraphs: [
      <>
        Start med <Link className={link} to={path + "#lejlighed"}>lejligheden</Link> eller{" "}
        <Link className={link} to={path + "#hus"}>huset</Link>. Du kan også gå direkte til{" "}
        <Link className={link} to={path + "#gipsvaegge"}>gipsvægge og lofter</Link>,{" "}
        <Link className={link} to={path + "#gulve"}>gulve og døre</Link>,{" "}
        <Link className={link} to={path + "#koekken-og-bad"}>køkken og bad</Link> eller{" "}
        <Link className={link} to={path + "#nedtagning-af-tapet"}>gamle vægbeklædninger</Link>.
      </>,
    ],
  },
  guide: [
    {
      id: "lejlighed",
      title: "Totalrenovering af lejlighed i København",
      paragraphs: [
        "Har du fået nøglerne til en ældre lejlighed? Vi kan ændre ruminddelingen med nye skillevægge, lægge gulv, montere døre og sætte vægge, lofter og træværk i stand. Fortæl os, om stuk, gamle fyldningsdøre og høje paneler skal bevares.",
        "Skriv gerne, hvornår du får adgang, og hvornår flyttelæsset kommer. Hvis foreningen har regler om arbejdstider, adgang eller ændringer i boligen, tager vi dem med i planlægningen.",
      ],
      to: quote,
      link: "Få en pris på renovering af din lejlighed",
    },
    {
      id: "hus",
      title: "Indvendig renovering af hus og rækkehus",
      paragraphs: [
        "Vil du renovere i etaper, mens du bor i huset? Vi aftaler, hvilke rum du skal kunne bruge undervejs. Måske skal værelserne stå klar først, så stue og entré kan tages bagefter.",
        "Beskriv gerne, om gulvet skal skiftes, om lofterne skal bygges om, og hvilke døre der skal blive. Det gør det lettere at planlægge overgange mellem rummene og at bestille de rigtige materialer.",
      ],
      to: quote,
      link: "Beskriv dit hus og de rum, der skal renoveres",
    },
    {
      id: "maling-ved-renovering",
      title: "Maling ved renovering – hvor går grænsen for arbejdet?",
      paragraphs: [
        "Når en dør flyttes, kan der være huller i væggen, afbrudte fodlister og en synlig overgang til den gamle maling. Fortæl os, om du vil have åbningen lukket og gjort klar til maling, eller om hele væggen skal males bagefter.",
        "Du kan også dele opgaven op rum for rum. Markér, hvilke rum der skal stå færdige først, og hvad du selv vil stå for. Så kan vi afgrænse tilbuddet til det, du har brug for nu.",
      ],
      to: "/ydelser/mindre-reparationer#gips",
      link: "Få vurderet en skade i en eksisterende gipsvæg eller et loft",
    },
    {
      id: "gipsvaegge",
      title: "Opsætning af gipsvæg med dør og montering af gipsloft",
      paragraphs: [
        "Vil du dele et rum, kan vi bygge en gipsvæg med eller uden dør. Oplys gerne væggens længde og rummets højde. Fortæl også, om der skal hænge skabe eller andet tungt på væggen, så vi kan tage højde for det i opbygningen.",
        "Ved et nyt gipsloft ser vi på den nuværende loftshøjde og placeringen af lamper og installationer. Vi aftaler, om prisen skal omfatte selve monteringen eller også spartling, filt og maling.",
      ],
      to: "/ydelser/mindre-reparationer",
      link: "Skal et eksisterende gipsloft repareres?",
    },
    {
      id: "gulve",
      title: "Gulvlægning i København – døre, trin og fodlister",
      paragraphs: [
        "Vi lægger nye gulve og kan også slibe og behandle eksisterende trægulve. Skriv, hvilken gulvtype du har i dag, og om det gamle gulv skal fjernes. Send gerne et billede af overgangen til naborummet.",
        "En ny gulvhøjde kan betyde, at dørene skal tilpasses. Vi kan tage karme, dørtrin og nye fodlister med i samme tilbud.",
      ],
    },
    {
      id: "koekken-og-bad",
      title: "Renovering af køkken og badeværelse",
      paragraphs: [
        "Hvad koster montering af et køkken? Det afhænger blandt andet af antallet af elementer, tilpasning af bordpladen og om de gamle skabe skal tages ned. Vedhæft gerne køkkentegningen, og skriv, om vægge og gulv skal sættes i stand samtidig.",
        "På badeværelset er det vigtigt at vide, hvad der skal bevares, og om placeringen af bad, vask eller afløb skal ændres. Vi afklarer opgavens omfang og fordelingen mellem fagene på forhånd. Autorisationskrævende el- og VVS-arbejde skal udføres af autoriserede virksomheder.",
      ],
      to: quote,
      link: "Send billeder af dit køkken eller badeværelse",
    },
    {
      id: "nedtagning-af-tapet",
      title: "Nedtagning af tapet og klargøring til maling",
      paragraphs: [
        "Har du savsmuldstapet og ønsker glatte vægge? Send et billede af strukturen og de steder, hvor tapetet har løsnet sig. Vi prissætter nedtagning og klargøring hver for sig.",
        "Når tapetet er væk, kan vi se, om enkelte huller kan udbedres lokalt, eller om der er brug for fuldspartling af væggen. Vi aftaler eventuelt ekstraarbejde med dig først.",
      ],
      to: "/priser#spartling-og-filt",
      link: "Se priser på fuldspartling og glasfilt",
    },
  ],
  steps: {
    heading: "Sådan planlægger vi din renovering",
    items: [
      { title: "Vis os rummene", text: "Send postnummer, billeder og en kort liste over dine ønsker. Skriv gerne, hvad der er vigtigst, og hvad du vil have som tilvalg." },
      { title: "Afklaring og opmåling", text: "Vi gennemgår materialer, mål og adgang. Hvis vi skal se boligen for at fastlægge prisen, aftaler vi et tidspunkt med dig." },
      { title: "Skriftligt tilbud", text: "Du kan se, hvilke opgaver og materialer der er med, hvilke fag der skal involveres, og hvad der aftales separat." },
      { title: "Udførelse og aflevering", text: "Vi følger den aftalte rækkefølge og gennemgår det færdige arbejde med dig. Vi afklarer ændringer og pris med dig, før vi udfører ekstraarbejde." },
    ],
  },
  table: {
    heading: "Hvad skal med i tilbuddet?",
    intro: "Her er fire eksempler på, hvordan du kan beskrive opgaven rum for rum.",
    columns: ["Rum", "Det vil jeg gerne have lavet", "Det vil jeg gerne bevare"],
    rows: [
      { p: "Stue", d: "Del rummet med en isoleret skillevæg og en dør. Mal begge sider.", h: "Det eksisterende plankegulv og stukken langs loftet." },
      { p: "Entré", d: "Læg nyt gulv og montér fodlister. Tilpas dørene.", h: "De oprindelige døre og karme." },
      { p: "Køkken", d: "Tag de gamle skabe ned, ret væggen op og montér det nye køkken.", h: "Gulvet og placeringen af vasken." },
      { p: "Soveværelse", d: "Fjern tapetet, spartl væggene, sæt filt op og mal.", h: "Loftet og det indbyggede skab." },
    ],
  },
  price: {
    heading: "Hvad koster en totalrenovering af en lejlighed?",
    paragraphs: [
      "To lejligheder på 80 m² kan kræve vidt forskelligt arbejde. En bolig med intakte gulve og døre koster typisk mindre at sætte i stand end en bolig, hvor køkkenet skal skiftes, og rummene skal deles op.",
      <>På <Link className={link} to="/priser">prislisten for malerarbejde</Link> finder du priser for de enkelte overflader. Vi beregner en samlet pris på renovering ud fra de opgaver, du vælger.</>,
    ],
    items: [
      "Antal rum, nye vægge, døre og ændringer i planløsningen.",
      "Gulvets opbygning, væggenes stand og valg af materialer.",
      "Hvad der skal tages ned, transporteres og bortskaffes.",
      "Adgang, etage, elevator og muligheder for at arbejde i flere rum ad gangen.",
    ],
    closing: (
      <>
        <Link to={quote} className={link}>Send din opgave med op til 8 billeder</Link>. Billederne giver os grundlag for en første vurdering. Vi aftaler den endelige pris, når omfang og forhold er afklaret.
      </>
    ),
  },
  context: {
    heading: "Renovering i Storkøbenhavn og på Sjælland",
    paragraphs: [
      <>
        Vi holder til i <Link to="/maler-hedehusene" className={link}>Hedehusene</Link> og arbejder blandt andet i{" "}
        <Link to="/maler-koebenhavn" className={link}>København</Link>, på{" "}
        <Link to="/maler-frederiksberg" className={link}>Frederiksberg</Link> og i{" "}
        <Link to="/maler-rodovre" className={link}>Rødovre</Link>,{" "}
        <Link to="/maler-ishoj" className={link}>Ishøj</Link> og{" "}
        <Link to="/maler-hvidovre" className={link}>Hvidovre</Link>.
      </>,
      <>
        Skal du aflevere en lejebolig, kan du sende udlejers krav til{" "}
        <Link to="/ydelser/maling-ved-fraflytning" className={link}>istandsættelse ved fraflytning</Link>.
        Du kan også få tilbud på <Link to="/ydelser/indendoers-maling" className={link}>indvendigt malerarbejde</Link> eller{" "}
        <Link to="/ydelser/facademaling" className={link}>facademaling</Link>.
      </>,
    ],
  },
  faqs: [
    {
      q: "Kan jeg få ét tilbud på en hel renovering?",
      a: "Ja. Send en liste over opgaverne i hvert rum. Vi samler de aftalte arbejder i ét skriftligt tilbud og angiver, hvad der eventuelt skal aftales særskilt med andre fagfolk.",
    },
    {
      q: "Kan jeg få en pris på en skillevæg i gips med dør?",
      a: "Ja. Skriv længde, loftshøjde og ønsket placering af døren. Oplys også, om vi skal tage isolering, karm, fodlister og en færdigmalet væg med i prisen.",
    },
    {
      q: "Hvad koster renovering af et hus pr. m²?",
      a: "Prisen pr. m² afhænger af, hvilke rum og installationer der ændres. To nye værelser og et nyt badeværelse kræver forskellige fag og materialer. Send en plantegning og dine ønsker til hvert rum, så vi kan give dig en samlet pris.",
    },
    {
      q: "Hvad påvirker prisen på renovering af badeværelse i København?",
      a: "Vi ser blandt andet på adgangen til lejligheden, hvad der skal fjernes, og om vask, bruser og afløb skal flyttes. Send billeder af de eksisterende forhold og en skitse af den ønskede indretning, så vi kan afklare arbejdet med de relevante fag.",
    },
    {
      q: "Kan jeg bo i huset under renoveringen?",
      a: "Det afhænger især af adgangen til køkken, bad og soveplads. Vi kan gennemgå en etapevis løsning med dig og afklare, hvilke rum der kan bruges undervejs.",
    },
    {
      q: "Hvad gør vi, hvis der er fugt eller skimmel?",
      a: "Fortæl os, hvor du har set tegn på fugt eller skimmel. Årsagen og omfanget skal afklares, før vi kan planlægge den videre istandsættelse af de berørte flader.",
    },
    {
      q: "Hvilke mål skal jeg sende?",
      a: "Skriv boligens gulvareal, antal rum og gerne loftshøjden. Gulvarealet er ikke det samme som vægarealet. Har du en plantegning, kan vi bruge den til den første vurdering.",
    },
  ],
  ctaTitle: "Hvilke rum vil du renovere?",
};

export default function ServiceRenovation() {
  return <ServicePageTemplate data={data} />;
}
