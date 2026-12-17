import { Link } from "react-router-dom";
import ServicePageTemplate, { ServicePageData } from "@/components/ServicePageTemplate";
import { hreflangAlternates } from "@/lib/enRoutes";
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

const data: ServicePageData = {
  alternates: hreflangAlternates(PATH),
  path: PATH,
  name: "Maling ved fraflytning",
  serviceType: "Maling og istandsættelse af lejlighed ved fraflytning",
  title: "Maling ved fraflytning i København – tilbud fra MAN MALER",
  description: "Søger du en maler til din flyttelejlighed? Send datoen for nøgleaflevering, udlejers krav og billeder. Få et tilbud på maling og reparation af huller.",
  keywords:
    "istandsættelse ved fraflytning, maling ved fraflytning, maling af flyttelejlighed, maling af lejlighed ved fraflytning, istandsættelse af lejlighed, maler til flyttelejlighed, fraflytningsmaling, maling ved fraflytning af lejebolig",
  h1: "Maling ved fraflytning i København og på Sjælland",
  lead: "Har du fået en dato for fraflytningssynet? Send den sammen med udlejers skriftlige krav og billeder af boligen. Så kan vi gennemgå det arbejde, du ønsker udført, før nøglerne skal afleveres.",
  quote: { text: "Få en pris på fraflytningsmaling", to: "/kontakt?opgave=fraflytning" },
  more: [
    { to: "/ydelser/mindre-reparationer", label: "Reparation af huller i væggen" },
    { to: "/priser", label: "Se malerpriser" },
    { to: "/maler-koebenhavn", label: "Maler i København" },
  ],
  guide: [
    {
      id: "istandsaettelse",
      title: "Hvad koster istandsættelse af en lejlighed ved fraflytning?",
      paragraphs: [
        "En udlejer kan have bedt om nymalede vægge i et enkelt rum eller om en mere omfattende istandsættelse. Skriv, om der også skal repareres døre, ordnes gulve eller gøres rent. Vi kan tage de aftalte opgaver med i ét tilbud.",
        "Et gulvareal på 70 m² er et godt udgangspunkt, men vi skal også kende antallet af rum, loftshøjden og skaderne på væggene. Send gerne en plantegning og billeder, så vi kan give en første vurdering.",
      ],
      to: "/kontakt?opgave=fraflytning",
      link: "Få en samlet pris på istandsættelse",
    },
    {
      title: "Maling af flyttelejlighed efter udlejers krav",
      paragraphs: [
        "Skal kun væggene males, eller står lofter, døre og karme også på listen? Send gerne et billede af det relevante afsnit i udlejers vejledning. Dæk navn, underskrift og andre personlige oplysninger til først.",
        "Vi beskriver rum og flader i tilbuddet, så du kan sammenholde det med kravene til aflevering. Skriv også, hvis du selv har udbedret huller efter lamper eller hylder.",
      ],
    },
    {
      title: "Send billeder af huller og slid",
      paragraphs: [
        "Tag et billede af hele væggen og et nærbillede af skaden. Det hjælper os med at vurdere reparationer efter hylder, tv-beslag og billeder. Oplys gerne, hvis du kender farvekoden.",
      ],
    },
    {
      title: "Hvornår kan maleren komme ind i flyttelejligheden?",
      paragraphs: [
        "Skriv, hvornår boligen er ryddet, og hvornår nøglerne skal afleveres. Hvis gulvslibning eller rengøring allerede er bestilt, så giv os datoerne. Vi tjekker, om der er tid til både arbejdet og tørring, før vi aftaler en startdato.",
      ],
      to: "/kontakt?opgave=fraflytning",
      link: "Send datoer og få en pris på fraflytningsmaling",
    },
  ],
  heroPoints: ["Klar til aflevering eller nye lejere", "Svar inden for 24 timer", "Gratis og uforpligtende tilbud"],
  image: { src: imgA, alt: "Tom lejlighed med afdækket gulv, klar til maling" },
  images: [
    { src: imgA, alt: "Tom lejlighed med afdækket gulv, klar til maling" },
    { src: imgB, alt: "Tom lejlighed med hvide vægge og trægulv" },
  ],
  imageHeading: "Lejligheden klar til aflevering",
  imageParagraphs: [
    "En fraflytning har en dato. Nøglerne skal afleveres, eller de næste lejere skal flytte ind. Derfor skal malerarbejdet passe ind i en stram tidsplan.",
    "Vi dækker af, reparerer huller og skader, spartler og maler vægge og lofter. Når vi er færdige, er lejligheden klar til syn eller indflytning.",
  ],
  summary: {
    heading: "Kort fortalt",
    items: [
      "Til lejere, der skal aflevere, og til udlejere, der skal have lejligheden klar til nye lejere.",
      "Huller og skader repareres og spartles, før der males.",
      "Du får et skriftligt tilbud, hvor det fremgår, hvad der er med.",
      "Vi kan arbejde uden for åbningstid og i weekenden efter aftale.",
    ],
  },
  intro: {
    heading: "Planlæg malingen før flyttesynet",
    paragraphs: [
      "Skriv både den dag, boligen er tom, og den dag, nøglerne skal afleveres. Hvis gulvene også skal slibes, aftaler vi, hvornår vi kan komme til panelerne.",
    ],
  },
  steps: {
    heading: "Sådan foregår en fraflytningsmaling",
    items: [
      {
        title: "Billeder og oplysninger",
        text: "Send billeder af rummene, antal kvadratmeter og din afleveringsdato. Fortæl, om der er huller, nikotin, tapet eller andre skader.",
      },
      {
        title: "Besigtigelse eller tilbud",
        text: "Hvis det er nødvendigt, kommer vi forbi. Ellers giver vi et tilbud ud fra billederne. Tilbuddet er skriftligt og viser, hvad der er med.",
      },
      {
        title: "Aftale om tidspunkt",
        text: "Vi aftaler dag og tid, så arbejdet passer med din aflevering eller de nye lejeres indflytning, også uden for åbningstid, hvis det er nødvendigt.",
      },
      {
        title: "Reparation og spartling",
        text: "Huller, revner og skader repareres og spartles, og overfladerne slibes, så resultatet bliver jævnt.",
      },
      {
        title: "Maling og aflevering",
        text: "Vægge og lofter males. Vi fjerner afdækningen og gennemgår lejligheden med dig, så den står klar til syn.",
      },
    ],
  },
  table: {
    heading: "Hvad indgår typisk i istandsættelsen?",
    intro:
      "Hvad der skal laves, afhænger af lejligheden og af lejekontrakten. Det er de poster, vi oftest støder på.",
    columns: ["Post", "Hvad vi gør", "Vær opmærksom på"],
    rows: [
      {
        p: "Huller og skader i vægge",
        d: "Reparerer og spartler huller efter skruer, dyvler og billeder.",
        h: "Dybe huller og større skader tager længere tid.",
      },
      {
        p: "Vægge og lofter",
        d: "Maler i to strøg, som regel i hvid eller en neutral farve.",
        h: "Aftal farven med udlejer, før vi går i gang.",
      },
      {
        p: "Nikotin og misfarvning",
        d: "Forbehandler pletterne, så de ikke slår igennem malingen.",
        h: "Lejligheder, hvor der er røget, kræver mere forarbejde. Send gerne billeder.",
      },
      {
        p: "Tapet",
        d: "Tager gammelt tapet ned og klargør væggen.",
        h: "Tapet kan ændre tidsplanen. Nævn det, når du skriver.",
      },
      {
        p: "Døre, karme og lister",
        d: "Maler døre, karme og fodlister, hvis de skal med.",
        h: "Skriv, om de skal være hvide, eller om farven skal skiftes.",
      },
      {
        p: "Fuger",
        d: "Fuger med acryl og silikone, hvor det trænger.",
        h: "Ofte en lille post, men det gør afleveringen pænere.",
      },
    ],
  },
  price: {
    heading: "Hvad koster maling ved fraflytning?",
    paragraphs: [
      "Prisen på maling ved fraflytning afhænger af de flader, der skal afleveres nymalede. Har du en lejlighed på 60 m², fortæller det os gulvarealet. Vi skal også kende rumfordelingen, loftshøjden og væggenes stand for at kunne regne en samlet pris.",
      "Disse forhold har størst betydning for prisen:",
    ],
    priceList: [0, 1, 2, 8, 9, 12, 13, 15, 16].map((index) => PRICES[index]),
    priceListAfter: 1,
    items: [
      "Antal kvadratmeter og antal rum.",
      "Antal huller og andre skader.",
      "Tapet, der skal fjernes.",
      "Nikotin eller kraftige pletter.",
      "Døre, karme og lister.",
      "Afleveringsdato og eventuelt arbejde uden for åbningstid.",
    ],
    closing: (
      <>
        Send billeder via <Link to="/kontakt?opgave=fraflytning" className={link}>kontaktformularen</Link>, så får du svar inden for 24
        timer. Tilbuddet er gratis og uforpligtende.
      </>
    ),
  },
  context: {
    heading: "Til lejere, udlejere og boligforeninger",
    paragraphs: [
      <>
        Er du lejer og skal aflevere, så send billeder af lejligheden, inden du bestiller syn. Så ved du, hvad der skal
        repareres og males. Er du udlejer eller ejendomsadministrator, kan vi tage flere lejligheder efter hinanden. Læs
        mere om vores <Link to="/b2b" className={link}>leje af malere og B2B-samarbejde</Link>.
      </>,
      <>
        Vi arbejder i hele København og på Sjælland, blandt andet i{" "}
        <Link to="/maler-hvidovre" className={link}>Hvidovre</Link>,{" "}
        <Link to="/maler-brondby" className={link}>Brøndby</Link>,{" "}
        <Link to="/maler-rodovre" className={link}>Rødovre</Link>,{" "}
        <Link to="/maler-glostrup" className={link}>Glostrup</Link>,{" "}
        <Link to="/maler-herlev" className={link}>Herlev</Link>,{" "}
        <Link to="/maler-lyngby" className={link}>Lyngby</Link>,{" "}
        <Link to="/maler-roskilde" className={link}>Roskilde</Link>,{" "}
        <Link to="/maler-hillerod" className={link}>Hillerød</Link> og{" "}
        <Link to="/maler-naestved" className={link}>Næstved</Link>.
      </>,
      <>
        Se også vores <Link to="/ydelser/indendoers-maling" className={link}>indvendige maling</Link>,{" "}
        <Link to="/ydelser/mindre-reparationer" className={link}>mindre reparationer</Link>,{" "}
        <Link to="/ydelser/renovering" className={link}>renovering</Link> og alle vores{" "}
        <Link to="/priser" className={link}>priser</Link>. Skal en bolig males og sættes i stand efter et dødsfald, er
        du også velkommen til at kontakte os.
      </>,
    ],
  },
  gallery: {
    heading: "Fra vores opgaver: lejligheder, vi har malet",
    intro:
      "Billeder fra rigtige lejligheder, hvor vi har afdækket, repareret og malet. Klik på et billede for at se det i stor størrelse.",
    photos: [
      { thumb: g5t, full: g5f, alt: "Tom lejlighed med afdækket gulv og en malerstige klar til arbejdet", caption: "Afdækket lejlighed, klar til maling" },
      { thumb: g1t, full: g1f, alt: "Maler på stige maler loft og væg i en lejlighed", caption: "Maling af loft og væg" },
      { thumb: g2t, full: g2f, alt: "Maler maler loft i et værelse med vindue", caption: "Maling af loft" },
      { thumb: g3t, full: g3f, alt: "Maler maler loft i et trapperum med afdækket gulv", caption: "Maling af loft i trapperum" },
      { thumb: g4t, full: g4f, alt: "Maler maler dør og karm grøn", caption: "Maling af dør og karm" },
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
      q: "Kan I love, at jeg får hele mit depositum tilbage?",
      a: "Nej. Udlejer vurderer boligen ved afleveringen. Vi kan beskrive og udføre de maleropgaver, vi har aftalt med dig.",
    },
    {
      q: "Hvad hvis jeg kun har fået mundtlig besked?",
      a: "Bed gerne udlejer om at bekræfte flader og farver på skrift. Det gør det lettere at afgrænse tilbuddet.",
    },
    {
      q: "Hvad er istandsættelse ved fraflytning?",
      a: "Det er det arbejde, der gør en lejlighed klar til aflevering, når en lejer flytter ud: reparation af skader, spartling, maling og ofte rengøring. Hvad lejeren skal stå for, står i lejekontrakten.",
    },
    {
      q: "Hvem betaler for maling ved fraflytning?",
      a: "Afklar med udlejer, hvem der bestiller arbejdet og modtager fakturaen. Vi kan specificere rum og behandlinger i tilbuddet, så I har et fælles grundlag for aftalen.",
    },
    {
      q: "Hvad koster maling af en lejlighed ved fraflytning?",
      a: "Det afhænger af størrelsen og tilstanden. Vægge i to strøg koster 65–150 kr./m² inkl. moms, lofter 115 kr./m², og spartling af vægge starter fra 85 kr./m². Send billeder, så får du et samlet tilbud.",
    },
    {
      q: "Hvor hurtigt kan I komme i gang?",
      a: "Det afhænger af, hvor travlt vi har. Skriv, hvornår lejligheden skal afleveres, så siger vi, om vi kan nå det. Vi svarer inden for 24 timer.",
    },
    {
      q: "Kan I male i weekenden eller om aftenen?",
      a: "Ja, efter aftale. Du kan kontakte os alle dage kl. 07:00–20:00. Skal vi male om aftenen eller i weekenden, aftaler vi tidspunktet med dig på forhånd.",
    },
    {
      q: "Kan I også reparere huller og skader før malingen?",
      a: "Ja. Vi reparerer og spartler huller og revner, inden vi maler. Du kan læse mere på siden om mindre reparationer.",
    },
    {
      q: "Kan I hjælpe, hvis der er røget i lejligheden?",
      a: "Ja, men det kræver ekstra forarbejde, fordi nikotin ellers kan slå igennem malingen. Send billeder, så vurderer vi opgaven.",
    },
    {
      q: "Arbejder I for udlejere og boligforeninger?",
      a: "Ja. Vi tager gerne flere lejligheder efter hinanden og kan aftale en fast ramme med administratorer og foreninger. Læs mere om vores B2B-samarbejde.",
    },
  ],
  ctaTitle: "Skal lejligheden afleveres snart?",
};

export default function ServiceMoveOut() {
  return <ServicePageTemplate data={data} />;
}
