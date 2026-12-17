import { Link } from "react-router-dom";
import { hreflangAlternates } from "@/lib/enRoutes";
import { PRICES_COMMON } from "@/lib/prices";
import ServicePageTemplate, { ServicePageData } from "@/components/ServicePageTemplate";
import interiorImg from "@/assets/interior.webp";

const data: ServicePageData = {
  alternates: hreflangAlternates("/ydelser/indendoers-maling"),
  path: "/ydelser/indendoers-maling",
  name: "Indvendig maling",
  serviceType: "Indvendig maling og malerarbejde",
  title: "Indendørs malerarbejde i hus og lejlighed | MAN MALER",
  description: "Få tilbud på indvendig maling af hus eller lejlighed. Se priser på vægge, lofter, spartling og filt. Send billeder og fortæl, hvornår du får nøglerne.",
  keywords:
    "indvendig maling, indendørs maling, maler vægge og lofter, maling af lejlighed, malerfirma københavn, maler pris, fraflytningsmaling, spartling",
  h1: "Indvendig maling af vægge, lofter og træværk",
  lead: "Skal du have malet et enkelt værelse eller hele boligen? Vi udfører indendørs malerarbejde i København og på Sjælland. Send billeder af rummene, så vi kan give dig en pris på de flader, du vil have malet.",
  quote: { text: "Få tilbud på indvendig maling", to: "/kontakt?opgave=indvendig" },
  more: [
    { to: "/priser", label: "Priser på indvendig maling" },
    { to: "/ydelser/indendoers-maling#lejlighed", label: "Maling af lejlighed" },
    { to: "/ydelser/indendoers-maling#hus", label: "Indvendig maling af hus" },
    { to: "/ydelser/indendoers-maling#spartling-og-filt", label: "Spartling og glasfilt" },
    { to: "/ydelser/mindre-reparationer", label: "Reparation af huller" },
  ],
  guide: [
    {
      id: "lejlighed",
      title: "Maling af lejlighed i København",
      paragraphs: [
        "Har du lige fået nøglerne, eller skal der males, mens du bor i lejligheden? Vi hjælper med alt fra stuen og entréen til samtlige vægge, lofter og paneler. Du vælger rummene, og vi samler arbejdet i ét skriftligt tilbud.",
        "Fortæl os, hvornår du får nøglerne, og hvornår møblerne kommer. Skal gulvene slibes i samme periode, aftaler vi rækkefølgen, så der også er tid til paneler og den sidste gennemgang.",
        "To lejligheder på 70 m² kan have vidt forskellige vægarealer. Små rum, høje lofter og mange døre ændrer omfanget. Send en plantegning og loftshøjden, så vi kan skelne mellem vægge, lofter og træværk.",
      ],
      to: "/ydelser/maling-ved-fraflytning",
      link: "Se maling ved fraflytning",
    },
    {
      id: "hus",
      title: "Hvad koster det at male et hus indvendigt?",
      paragraphs: [
        "Skal vi male både stuer og værelser, men kun loftet i køkkenet? Markér rummene på en plantegning. Ved maling af et hus indvendigt regner vi vægge, lofter og træværk hver for sig, så du kan se, hvad det koster at tage døre og paneler med.",
        "Har du loft til kip eller en trappe med høje vægge, så send et billede, der viser højden og pladsen på gulvet. Hvis I bor i huset under arbejdet, kan vi aftale, hvilke rum vi tager først.",
      ],
      to: "/kontakt?opgave=indvendig",
      link: "Få et tilbud på maling af huset",
    },
    {
      id: "spartling-og-filt",
      title: "Fuldspartling og filt på vægge",
      paragraphs: [
        "Små huller efter skruer kan ofte repareres enkeltvis. Hvis hele væggen er ujævn, vurderer vi, om det giver bedre mening at spartle den fra hjørne til hjørne.",
        "Ved fuldspartling behandler vi hele væggen. Vi sætter også glasfilt op på hele vægflader for at undgå synlige samlinger omkring en reparation.",
        "Send et billede af hele væggen og et nærbillede af overfladen. Skriv, om du selv vil male, eller om du ønsker væggen færdigmalet. Så kan vi skelne mellem slibning, grunding, filt og maling i tilbuddet.",
      ],
      to: "/priser#spartling-og-filt",
      link: "Se priser på spartling og filt pr. m²",
    },
    {
      title: "Fra mørk væg til en lysere farve",
      paragraphs: [
        "Vis os gerne både den nuværende farve og den nuance, du ønsker. Underlaget og farveskiftet har betydning for, hvor mange behandlinger vi foreslår. Vi beskriver dem i dit tilbud.",
      ],
    },
    {
      title: "Sådan gør du klar",
      paragraphs: [
        "Vi aftaler, hvilke møbler der skal flyttes, og hvad vi dækker af. Skal gulvet også slibes, afklarer vi rækkefølgen med dig, før vi planlægger den sidste behandling af panelerne.",
      ],
    },
  ],
  heroPoints: ["Gratis og uforpligtende tilbud", "Svar inden for 24 timer", "Dækker København og hele Sjælland"],
  image: {
    src: interiorImg,
    alt: "Malerarbejde af vægge og lofter i en bolig",
  },
  imageHeading: "En professionel maler gør forskellen i detaljerne",
  imageParagraphs: [
    "Et godt malerresultat ses i overgangene: skarpe kanter ved lofter og lister, ensartet glans på tværs af væggen og ingen synlige rullespor i dagslys. Det kræver tid til forarbejdet og erfaring med både materialer og underlag.",
    "Hos MAN MALER arbejder vi med indvendig maling af private boliger og erhvervslokaler. Du får et skriftligt tilbud, hvor flader, antal strøg og materialer er beskrevet, så du ved præcis, hvad der er med.",
  ],
  intro: {
    heading: "Hvilke flader skal have ny farve?",
    paragraphs: [
      "Start med at vælge vægge, loft eller begge dele. Kig så på fodpaneler, vindueskarme og døre i dagslys. Hvis de også trænger, kan vi tage dem med som særskilte poster i tilbuddet.",
    ],
  },
  steps: {
    heading: "Sådan foregår et malerforløb hos os",
    items: [
      {
        title: "Besigtigelse og tilbud",
        text: "Du sender billeder, mål og en kort beskrivelse, eller vi kommer forbi. Derefter får du et skriftligt tilbud med omfang, antal strøg og materialer.",
      },
      {
        title: "Afdækning og beskyttelse",
        text: "Gulve, møbler, vinduer og stikkontakter dækkes af, så støv og maling ikke havner, hvor det ikke skal.",
      },
      {
        title: "Forarbejde",
        text: "Vi vasker, sliber, spartler og reparerer, og grunder, hvor underlaget kræver det, for eksempel på nyspartlede flader, nikotinpletter eller ved skift fra mørk til lys farve.",
      },
      {
        title: "Maling",
        text: "Loftet males først, derefter væggene og til sidst træværket. Normalt påføres to strøg for en dækkende og ensartet finish.",
      },
      {
        title: "Aflevering",
        text: "Afdækningen fjernes, rummet ryddes, og vi gennemgår resultatet sammen med dig, før opgaven er afsluttet.",
      },
    ],
  },
  table: {
    heading: "Den rigtige maling til hvert rum og hver flade",
    intro:
      "Vægge, lofter og træværk stiller forskellige krav til glans, slidstyrke og forarbejde. Her er et overblik over de valg, vi typisk træffer sammen med dig.",
    columns: ["Rum eller flade", "Typisk løsning", "Vær opmærksom på"],
    rows: [
      {
        p: "Lofter",
        d: "Meget mat loftmaling (lav glans), der dæmper genskin og skjuler små ujævnheder.",
        h: "Males først. Lofter med pletter eller tidligere mørk farve kræver ofte grunder og to strøg.",
      },
      {
        p: "Vægge i stue og soveværelse",
        d: "Mat eller let mat vægmaling i en ensartet kulør.",
        h: "Spartling og slibning af huller og samlinger er afgørende for et jævnt lys på væggen.",
      },
      {
        p: "Køkken og entré",
        d: "Vaskbar vægmaling med høj slidstyrke.",
        h: "Fedt, stænk og berøring slider mest. Vælg en maling, der kan tørres af uden at blive mat eller skjoldet.",
      },
      {
        p: "Badeværelse og vådrum",
        d: "Fugtbestandig maling tilpasset vådrum.",
        h: "Underlaget skal være tørt og ventilationen i orden. Skimmel behandles, før der males.",
      },
      {
        p: "Træværk, døre og lister",
        d: "Slidstærk træmaling i silkemat til halvblank finish.",
        h: "Tidligere malede flader afvaskes og slibes, og ubehandlet træ grundes.",
      },
      {
        p: "Vægge med tapet",
        d: "Maling over egnet glasvæv, eller maling efter nedtagning af tapet.",
        h: "Løst tapet fjernes, og væggen spartles. Vi vurderer, om tapetet kan males over, ved besigtigelsen.",
      },
    ],
  },
  price: {
    heading: "Priser på indendørs malerarbejde",
    paragraphs: [
      "Her kan du se vores priser på de mest almindelige opgaver. Vi regner dem i danske kroner inkl. 25 % moms. De er vejledende, fordi forarbejdet og detaljerne ofte fylder mere end selve malingen, så to rum af samme størrelse kan have forskellig pris.",
      "Disse forhold har størst betydning for prisen:",
    ],
    priceList: PRICES_COMMON,
    priceListAfter: 1,
    items: [
      "Areal og loftshøjde, samt antal rum der skal males.",
      "Antal strøg, og om der skal skiftes fra mørk til lys farve.",
      "Underlagets stand: huller, revner, spartling, nikotin- og vandskader.",
      "Tapet, der skal fjernes, før væggene kan males.",
      "Træværk, lister, døre og vinduer, fordi detaljearbejde tager tid.",
      "Adgangsforhold, for eksempel etage uden elevator eller begrænset parkering.",
      "Om rummene er møblerede eller tomme.",
    ],
    closing: (
      <>
        Derfor giver vi et skriftligt tilbud, hvor omfanget er beskrevet, i stedet for et løst prisoverslag.
        Du kan sende billeder og mål via <Link to="/kontakt?opgave=indvendig" className="text-primary hover:underline">kontaktformularen</Link>
        og få svar inden for 24 timer.
      </>
    ),
  },
  context: {
    heading: "Indvendig maling af lejligheder, huse og erhverv",
    paragraphs: [
      <>
        I ældre etageejendomme, som vi ofte arbejder i på <Link to="/maler-frederiksberg" className="text-primary hover:underline">Frederiksberg</Link> og
        i <Link to="/maler-koebenhavn" className="text-primary hover:underline">København</Link>, kræver stuklofter, paneler og gammelt tapet ekstra omhu.
        Til villaer med flere rum og bygninger på grunden planlægger vi arbejdet samlet, som beskrevet for <Link to="/maler-lyngby" className="text-primary hover:underline">Lyngby</Link> og <Link to="/maler-gentofte" className="text-primary hover:underline">Gentofte</Link>.
      </>,
      <>
        Skal boligen gøres klar til salg, kan det betale sig at prioritere entré, stue og køkken. Læs mere om det under <Link to="/maler-taastrup" className="text-primary hover:underline">Taastrup</Link>.
        Ved fraflytning er hurtig og ensartet maling vigtig (læs om vores <Link to="/ydelser/maling-ved-fraflytning" className="text-primary hover:underline">maling og istandsættelse ved fraflytning</Link>), både i private lejemål (se <Link to="/maler-roskilde" className="text-primary hover:underline">Roskilde</Link>) og i almene boliger, som i <Link to="/maler-ishoj" className="text-primary hover:underline">Ishøj</Link>.
      </>,
      <>
        I kontorer og butikker planlægger vi arbejdet uden for åbningstid, så driften ikke forstyrres. Du kan læse om erhvervsopgaver og brandfarver på siderne for <Link to="/maler-ballerup" className="text-primary hover:underline">Ballerup</Link>, <Link to="/maler-herlev" className="text-primary hover:underline">Herlev</Link> og <Link to="/maler-naestved" className="text-primary hover:underline">Næstved</Link>.
        Har du også brug for at få malet huset udvendigt, kan du læse om vores <Link to="/ydelser/facademaling" className="text-primary hover:underline">facademaling</Link>. Er væggene eller loftet skadet af fugt eller skimmel, finder du mere under <Link to="/ydelser/renovering" className="text-primary hover:underline">renovering</Link>, og til kontorer og butikker se <Link to="/ydelser/erhvervsmaling" className="text-primary hover:underline">erhvervsmaling</Link>.
      </>,
    ],
  },
  faqs: [
    {
      q: "Kan I nøjes med at male loftet?",
      a: "Ja. Send et oversigtsbillede og loftets mål. Hvis der er revner eller skjolder, vil vi også gerne se et nærbillede.",
    },
    {
      q: "Kan jeg selv vælge farve?",
      a: "Ja. Har du en farvekode, så send den gerne sammen med billederne.",
    },
    {
      q: "Kan I reparere min væg uden at sætte ny filt op?",
      a: "Det afhænger af skaden og den nuværende overflade. Vi vurderer mulighederne ud fra dine billeder og fortæller, hvis vi har brug for at se væggen tættere på.",
    },
    {
      q: "Hvor lang tid tager det at male en lejlighed?",
      a: "Det afhænger af størrelsen og underlagets stand. En lejlighed på 70-80 m² kan ofte males på få dage, hvis der ikke skal laves omfattende spartling eller fjernes tapet. Ved større boliger eller mange reparationer planlægger vi en længere periode, som fremgår af tilbuddet.",
    },
    {
      q: "Kan jeg blive boende, mens I maler?",
      a: "I mange tilfælde ja, især hvis det kun er enkelte rum. Ved større opgaver anbefaler vi, at de berørte rum tømmes eller midlertidigt ikke bruges. Det giver et bedre resultat og et kortere forløb.",
    },
    {
      q: "Skal jeg selv flytte møblerne?",
      a: "Mindre møbler flytter og afdækker vi. Ønsker du, at vi også håndterer tungere møbler, aftaler vi det på forhånd, så det fremgår af tilbuddet.",
    },
    {
      q: "Hvor mange strøg maling skal der på væggene?",
      a: "Normalt to strøg for et dækkende og ensartet resultat. Ved skift fra mørk til lys farve, eller på flader med pletter, kan der være behov for grunder eller et ekstra strøg.",
    },
    {
      q: "Kan I fjerne tapet, før I maler?",
      a: "Ja. Tapetet fjernes, væggene repareres og spartles, og først derefter males der. Sidder tapetet fast og egner sig til det, kan det i nogle tilfælde males over. Det vurderer vi ved besigtigelsen.",
    },
    {
      q: "Hvad koster indvendig maling?",
      a: "Prisen afhænger af areal, antal rum, underlagets stand, antal strøg og adgangsforhold. Vi giver altid et gratis og uforpligtende tilbud, efter vi har set eller fået beskrevet opgaven.",
    },
    {
      q: "Maler I også indvendigt i erhvervslokaler?",
      a: "Ja, vi maler kontorer, butikker og andre erhvervslokaler. Arbejdet planlægges ofte uden for åbningstid eller i etaper, så driften kan fortsætte.",
    },
  ],
  ctaTitle: "Klar til at få malet indvendigt?",
};

export default function ServiceIndoor() {
  return <ServicePageTemplate data={data} />;
}
