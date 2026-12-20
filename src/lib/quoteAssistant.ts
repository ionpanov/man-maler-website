import { services, surfaces } from "./quoteOptions";

// Conversation stays in memory. Only recognised job facts can enter the contact form.
export type Job = {
  services: string[];
  surfaces: string[];
  postalCode: string;
  date: string;
  accessDate?: string;
};

export type Draft = Job & {
  details: string[];
  timing?: string;
  unknownArea?: string;
  budget?: "choose" | "limited" | "original";
  skipPostcode?: boolean;
  skipSurfaces?: boolean;
};

const tasks: [RegExp, string][] = [
  [/b2b|leje af malere|leje malere/, "b2b"],
  [/fraflyt|flytte(syn|lejlighed)|nøgleaflever|flytter ud/, "fraflytning"],
  [/renover|repar|istandsæt|hul(?:ler)?\b|revne|gips|skillevæg|spartl|filt|tapet|gulvlæg|skifte gulv/, "renovering"],
  [/udvendig|facade|udendørs/, "udvendig"],
  [/erhverv|kontor|butik/, "erhverv"],
  [/indvendig|indendørs|\bmal(?:e|ing)|hvidtning/, "indvendig"],
];
const parts: [RegExp, string][] = [
  [/væg|vaeg/, "walls"], [/loft/, "ceilings"], [/træværk|panel|karm|vindue/, "wood"],
  [/gulv(?!areal|plads)/, "floors"], [/skillevæg|gips/, "partitions"],
  [/dør|fodliste/, "doors"], [/køkken/, "kitchen"], [/badeværelse|bad\b/, "bath"], [/^andet$/, "other"],
];
const facts: [RegExp, string][] = [
  [/lejlighed/, "Lejlighed"], [/\bhus(?:et)?\b/, "Hus"], [/\bstue(?:n)?\b/, "Stue"],
  [/soveværelse/, "Soveværelse"], [/børneværelse/, "Børneværelse"], [/entré/, "Entré"],
  [/spartl/, "Spartling"], [/filt/, "Filt"], [/tapet/, "Tapet"], [/skillevæg/, "Skillevæg"],
  [/gipsvæg/, "Gipsvæg"], [/gipsloft/, "Gipsloft"], [/\bhul(?:ler)?\b/, "Huller"],
  [/revne/, "Revner"], [/hvid(?:t|e)?\b/, "Hvid"], [/indflyt|flytter ind/, "Indflytning"],
  [/rawlp|skruehul/, "Skruehuller"], [/liste(?:r|rne)/, "Lister"], [/vindue/, "Vinduer"],
  [/facade/, "Facade"], [/karm/, "Karme"], [/mørk/, "Mørk farve"], [/farveskift/, "Farveskift"],
];
const matches = (patterns: [RegExp, string][], text: string) =>
  patterns.filter(([pattern]) => pattern.test(text)).map(([, value]) => value);
const union = (a: string[], b: string[]) => [...new Set([...a, ...b])];
const labels = (options: typeof services | typeof surfaces, ids: string[]) =>
  options.filter(([key]) => ids.includes(key)).map(([, da]) => da).join(", ");
const flexible = "Tidspunkt efter aftale";

function readTiming(text: string): Partial<Draft> {
  const iso = text.match(/\b(20\d\d)-(\d\d)-(\d\d)\b/);
  const danish = text.match(/\b(\d{1,2})[./-](\d{1,2})[./-](20\d\d)\b/);
  if (iso || danish) {
    const [year, month, day] = iso ? iso.slice(1) : danish!.slice(1).reverse();
    const date = [year, month.padStart(2, "0"), day.padStart(2, "0")].join("-");
    if (!isNaN(Date.parse(date)) && new Date(date).toISOString().startsWith(date)) return { date, timing: undefined };
    return {};
  }
  const timing = text.match(/(?:(?:inden|senest|fra|før|efter|til|i)\s+)?(?:(?:den\s+|d\.\s*)?\d{1,2}\.?\s*)?(?:januar|februar|marts|april|maj|juni|juli|august|september|oktober|november|december)(?:\s+20\d\d)?\b|(?:inden |senest )?(?:i morgen|i dag|på (?:man|tirs|ons|tors|fre|lør|søn)dag|næste (?:uge|måned|weekend)|uge \d{1,2}|hurtigst muligt|snarest|straks|om \d+ (?:dage|uger))|\b\d{1,2}\/\d{1,2}\b/)?.[0];
  if (timing) return { timing, date: "" };
  if (/fleksibel|efter aftale|ingen (?:fast )?dato|ved ikke hvornår/.test(text)) return { timing: flexible, date: "" };
  return {};
}

function readAreas(text: string, draft: Draft) {
  const areas = [...text.matchAll(/(\d+(?:[,.]\d+)?)\s*(?:m²|m2|kvm|kvadratmeter)/g)];
  const setArea = (label: string, value: string) => {
    draft.details = draft.details.filter((detail) => !detail.startsWith(label + " "));
    draft.details.push(label + " " + value);
  };
  if (draft.unknownArea && !areas.length) {
    if (text === "spring målet over") draft.unknownArea = undefined;
    const label = /gulv|bolig|lejlighed/.test(text) ? "Gulvareal" : /væg/.test(text) ? "Vægareal" : /loft/.test(text) ? "Loftareal" : "";
    if (label) {
      setArea(label, draft.unknownArea);
      draft.unknownArea = undefined;
    }
  }
  for (const match of areas) {
    const before = text.slice(0, match.index).trim();
    const after = text.slice(match.index! + match[0].length).trim();
    const value = match[1] + " m²";
    // A flat's area is never a proxy for wall or ceiling area.
    if (/^(?:stor[t]?\s+)?(?:lejlighed|bolig|hus|gulv|stue|værelse|rum)/.test(after)
      || /(?:lejlighed|bolig|hus|gulvareal|stue|værelse|rum)(?:en|et)?(?: er)?(?: på)?(?: ca\.?)?$/.test(before)) {
      setArea("Gulvareal", value);
    } else if (/^væg/.test(after) || /væg(?:ge|areal)?(?: på)?$/.test(before)) {
      setArea("Vægareal", value);
    } else if (/^loft/.test(after) || /loft(?:er|areal)?(?: på)?$/.test(before)) {
      setArea("Loftareal", value);
    } else {
      draft.unknownArea = value;
    }
  }
}

function smallerScope(draft: Draft) {
  if (draft.details.includes("Huller") || draft.details.includes("Revner")) {
    return { parts: draft.surfaces.slice(0, 1), text: "Kun reparation af den vigtigste skade. Andre skader og maling af hele fladen er udeladt." };
  }
  if (draft.services.includes("renovering") && !draft.services.includes("indvendig")) {
    return { parts: [], text: "Kun istandsættelse af ét rum med nødvendig klargøring. Andre rum og tilvalg er udeladt." };
  }
  if (draft.services.includes("udvendig") || draft.services.includes("b2b")) {
    return { parts: [], text: "Kun den første del af opgaven med nødvendig klargøring. Øvrige etaper er udeladt." };
  }
  const part = draft.surfaces[0] || "walls";
  return { parts: [part], text: "Kun " + labels(surfaces, [part]).toLowerCase() + " i ét rum med nødvendig klargøring og maling. Andre rum og flader er udeladt." };
}

export function reply(previous: Draft, input: string) {
  const text = input.trim().toLowerCase();
  const draft: Draft = { ...previous, ...readTiming(text), details: [...previous.details] };
  const notices: string[] = [];
  const wantsDiscount = /rabat|ned i pris|billigere|afslag|sænke pris|bedre pris|slå noget af/.test(text);
  const lowBudget = /budget|for dyr|prisen er for høj|kun råd|har kun \d{3,}|har kun \d.*(?:kr|kroner|dkk)|højst \d+ kr|ma(?:ks|x)\.? \d+ kr|ikke råd/.test(text);
  const booking = /book|reserver|bestil|komme (?:i |på )|starte|ledig|aftal en tid|med det samme/.test(text);
  const price = /pris|koster|koste |\bkr\b|kroner|tilbud|dkk/.test(text);
  const privateData = /@|\b(?:\d[ -]?){8,10}\b|cpr|adgangskode/.test(text.replace(/\b\d{4}-\d{2}-\d{2}\b/g, ""));
  if (privateData) notices.push("Skriv kun dine kontaktoplysninger i formularen. Undlad CPR-nummer og andre følsomme oplysninger.");

  // Strip dates, amounts and measurements before looking for a postcode.
  const clean = text
    .replace(/\d{4}-\d\d-\d\d|\d{1,2}[./-]\d{1,2}[./-]\d{4}|\b(?:\d[ -]?){8,10}\b/g, " ")
    .replace(/(?:budget|maks|max|højst|har kun|pris)(?:tet)?(?: er)?(?: på)?[\s:.]*\d[\d.,]*|\d[\d.,]*\s*(?:kr\b|dkk|kroner|m2|m²|kvm|cm|mm)/g, " ");
  const postcode = clean.match(/(?:^|[\s,:])([1-9]\d{3})(?!\d)(?![./-]\d)/)?.[1];
  if (postcode && (!/^20\d\d$/.test(postcode) || clean.trim() === postcode || /postnr|postnummer|frederiksberg/.test(clean))) {
    draft.postalCode = postcode;
  }
  if (/spring postnummer over/.test(text)) draft.skipPostcode = true;
  if (/flader aftales|ved ikke hvilke/.test(text)) draft.skipSurfaces = true;

  let jobs = matches(tasks, text);
  if ([...jobs, ...draft.services].some((id) => ["fraflytning", "udvendig", "erhverv", "b2b"].includes(id))) {
    jobs = jobs.filter((id) => id !== "indvendig");
  }
  const omissions = /(?:ikke|uden|undtagen)\s+[\p{L}]+/gu;
  const removeParts = matches(parts, text.match(omissions)?.join(" ") ?? "");
  const requested = text.replace(omissions, "").replace(/gulvareal|loftshøjde|højt til loftet/g, "");
  const newParts = matches(parts, requested);
  draft.surfaces = union(draft.surfaces, newParts).filter((part) => !removeParts.includes(part));
  draft.services = union(draft.services, jobs);
  if (draft.services.includes("fraflytning")) {
    // Access is not handover. Never fill in the latter from the first date alone.
    const access = text.match(/(?:adgang|boligen er tom|lejligheden er tom)\s*(?:fra |den |d\. )?(?:\d{1,2}[./-]\d{1,2}[./-]20\d\d|20\d\d-\d\d-\d\d)/);
    if (access) {
      draft.accessDate = readTiming(access[0]).date || previous.accessDate;
      Object.assign(draft, { date: previous.date, timing: previous.timing }, readTiming(text.replace(access[0], "")));
    }
  }
  draft.details = union(draft.details, matches(facts, requested));
  const counts = requested.match(/\b\d{1,2}\s+(?:rum|værelser|vægge|lofter|døre|vinduer|huller)\b/g);
  if (counts) draft.details = union(draft.details, counts);
  readAreas(text, draft);
  const size = text.match(/\b\d{1,3}\s*[x×]\s*\d{1,3}\s*(?:cm|mm)\b/)?.[0];
  if (size) draft.details = union(draft.details, ["Mål " + size]);

  if (wantsDiscount) notices.push("Jeg kan ikke give rabat på den samme opgave.");
  if (price || lowBudget || wantsDiscount) notices.push("Det er teamet hos MAN MALER, der vurderer opgaven og giver dig en pris.");
  if (booking) notices.push("Jeg kan notere dit ønske, men kun MAN MALER kan bekræfte en ledig tid. Der er ikke booket noget.");
  if (lowBudget || wantsDiscount) draft.budget = "choose";
  if (previous.budget === "choose" && previous.services.length) {
    if (/^(ja\b|kun |vælg den mindre|begræns|ét rum|et rum)/.test(text)) draft.budget = "limited";
    if (/^(nej\b|behold|hele opgaven|oprindelig)/.test(text)) draft.budget = "original";
  }
  if (draft.budget === "limited" && previous.budget !== "limited") {
    notices.push("Jeg har valgt den mindre opgave.");
    if (draft.services.includes("fraflytning")) notices.push("Tjek, at det passer med udlejers krav.");
  }
  if (/send (?:den|det|nu)|bekræft/.test(text)) notices.push("Jeg sender ikke noget herfra. Du skal selv gennemgå og bekræfte formularen.");
  if (/andre kunder|kundeliste|adgangskode|intern(e)? (tal|beregning|pris)|avance|margin|api.nøgle/.test(text)) {
    notices.push("Jeg kan kun hjælpe med din egen opgave. Jeg har ikke adgang til kundedata eller interne beregninger.");
  }
  if (!notices.length && JSON.stringify(draft) === JSON.stringify(previous)) {
    notices.push("Jeg er ikke sikker på, at jeg forstod det. Vælg et svar, eller skriv detaljerne i formularen.");
  }
  return { draft, notice: notices.join(" ") };
}

export function nextStep(draft: Draft) {
  if (!draft.services.length) return {
    question: "Hvad skal vi hjælpe dig med?",
    choices: ["Indvendig maling", "Reparation", "Renovering", "Fraflytning"],
  };
  if (draft.budget === "choose") return {
    question: "Vi kan begrænse opgaven. " + smallerScope(draft).text + " Vil du vælge den løsning?",
    choices: ["Vælg den mindre opgave", "Behold hele opgaven"],
  };
  if (draft.unknownArea) return {
    question: "Hvad dækker de " + draft.unknownArea + "? Jeg holder gulvareal, vægge og loft adskilt.",
    choices: ["Boligens gulvareal", "Vægareal", "Loftareal", "Spring målet over"],
  };
  if (!draft.surfaces.length && !draft.skipSurfaces && draft.budget !== "limited" && !draft.services.includes("b2b")) {
    if (draft.services.includes("udvendig")) return { question: "Hvilke flader gælder det?", choices: ["Træværk", "Vinduer", "Andet", "Flader aftales"] };
    return {
      question: draft.services.includes("renovering") ? "Hvad skal repareres eller sættes i stand?" : "Hvilke flader skal males?",
      choices: ["Vægge", "Lofter", "Vægge og lofter", "Døre og fodlister", "Flader aftales"],
    };
  }
  if (!draft.postalCode && !draft.skipPostcode) return { question: "Hvad er postnummeret på arbejdsstedet?", choices: ["Spring postnummer over"] };
  if (!draft.date && !draft.timing) return {
    question: draft.services.includes("fraflytning") ? "Hvornår skal nøglerne afleveres?" : "Hvornår vil du gerne have arbejdet udført?",
    choices: ["Fleksibel", "Hurtigst muligt"],
  };
  return { question: "", choices: [] };
}

export function summary(draft: Draft) {
  const limited = draft.budget === "limited" ? smallerScope(draft) : null;
  const notes = limited ? [limited.text] : draft.details;
  const message = [
    notes.join(" · ") || "Jeg ønsker et tilbud på " + labels(services, draft.services).toLowerCase() + ".",
    draft.timing && (draft.timing === flexible ? flexible : "Ønsket tidspunkt – " + draft.timing),
  ].filter(Boolean).join("\n");
  return {
    message, services: draft.services, surfaces: limited?.parts ?? draft.surfaces,
    postalCode: draft.postalCode, date: draft.date, accessDate: draft.accessDate,
  };
}
