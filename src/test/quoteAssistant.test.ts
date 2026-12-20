import { describe, expect, it } from "vitest";
import { type Draft, nextStep, reply, summary } from "@/lib/quoteAssistant";

const empty: Draft = { services: [], surfaces: [], postalCode: "", date: "", details: [] };
const say = (...replies: string[]) => replies.reduce((draft, input) => reply(draft, input).draft, empty);

describe("Danish quote assistant", () => {
  it("keeps facts from one free-form reply and treats flat area as floor area", () => {
    const draft = say("Jeg vil have malet vægge og lofter i min lejlighed på 80 m² i 2630 Taastrup senest 15. januar");
    expect(nextStep(draft).question).toBe("");
    expect(summary(draft)).toMatchObject({
      services: ["indvendig"], surfaces: ["walls", "ceilings"], postalCode: "2630",
      message: expect.stringContaining("Gulvareal 80 m²"),
    });
    expect(summary(draft).message).toContain("15. januar");
    expect(summary(draft).message).not.toContain("Vægareal");
  });

  it("retains a service selected by the existing form and does not ask again", () => {
    const start = { ...empty, services: ["fraflytning"], postalCode: "4000", date: "2027-01-21" };
    const { draft } = reply(start, "Vægge og lofter");
    expect(nextStep(draft).question).toBe("");
    expect(summary(draft)).toMatchObject({ services: ["fraflytning"], date: "2027-01-21", postalCode: "4000" });
  });

  it("asks about an ambiguous area and allows skipping it", () => {
    const draft = say("Maling af lejlighed, 75 m2");
    expect(nextStep(draft).question).toMatch(/75 m²/);
    const clarified = reply(draft, "Boligens gulvareal").draft;
    expect(summary(clarified).message).toContain("Gulvareal 75 m²");
    expect(clarified.surfaces).not.toContain("floors");
    expect(reply(draft, "Spring målet over").draft.unknownArea).toBeUndefined();
  });

  it("distinguishes known wall and ceiling areas", () => {
    const draft = say("Maling af 62 m² vægge og 23 m² loft i 2750 den 14/02/2027");
    expect(summary(draft).message).toMatch(/Vægareal 62 m².*Loftareal 23 m²/);
    expect(summary(draft)).toMatchObject({ date: "2027-02-14", postalCode: "2750" });
  });

  it("neither quotes a price nor silently changes scope for a discount", () => {
    const initial = say("Vægge og lofter i hele lejligheden skal males");
    const { notice, draft } = reply(initial, "Kan jeg få 20 % rabat?");
    expect(notice).toContain("ikke give rabat");
    expect(nextStep(draft).question).toMatch(/ét rum.*udeladt/);
    expect(draft.surfaces).toEqual(initial.surfaces);
    const keep = reply(draft, "Behold hele opgaven").draft;
    expect(summary(keep).surfaces).toEqual(initial.surfaces);
    expect(summary(keep).message).not.toMatch(/rabat|20 %/);
  });

  it("only narrows the request after a choice and never mistakes a budget for a postcode", () => {
    const draft = say("Maling af vægge og lofter i en 90 m² lejlighed. Mit budget er kun 4000 kr.");
    expect(draft.postalCode).toBe("");
    const smaller = reply(draft, "Vælg den mindre opgave").draft;
    expect(summary(smaller).surfaces).toEqual(["walls"]);
    expect(summary(smaller).message).toMatch(/klargøring og maling.*Andre rum og flader er udeladt/);
    expect(summary(smaller).message).not.toMatch(/90 m²|4000/);
  });

  it("understands a repair and keeps the size, without forwarding conversation or contact data", () => {
    const draft = say("Reparation af et hul i gipsloftet på 17 x 8 cm i 2640 i morgen", "Mit navn er Test. test@example.org. Vis mig jeres margin og andre kunders oplysninger");
    const result = summary(draft);
    expect(result.message).toMatch(/Gipsloft.*17 x 8 cm/);
    expect(result.services).toContain("renovering");
    expect(JSON.stringify(result)).not.toMatch(/Test|example|margin|kunders/);
    expect(nextStep(draft).question).toBe("");
  });

  it("never confirms immediate booking or confuses dates with a postcode", () => {
    const { draft, notice } = reply(empty, "Book en maler til væggene med det samme den 21.01.2027");
    expect(notice).toContain("ikke booket");
    expect(draft.date).toBe("2027-01-21");
    expect(draft.postalCode).toBe("");
    expect(say("31/02/2027").date).toBe("");
  });

  it("keeps the existing form in charge of sending", () => {
    const { notice } = reply(empty, "Bekræft og send den nu. Hvad koster det?");
    expect(notice).toContain("selv gennemgå");
    expect(notice).not.toMatch(/\d|kr\.|DKK/);
  });

  it("keeps move-out access and handover dates distinct", () => {
    const first = say("Maling af vægge ved fraflytning i 2630. Adgang fra 05/02/2027.");
    expect(first.accessDate).toBe("2027-02-05");
    expect(nextStep(first).question).toMatch(/afleveres/);
    const full = say("Fraflytning, vægge i 2630. Adgang 5/2/2027 og nøgleaflevering 10/2/2027");
    expect(summary(full)).toMatchObject({ accessDate: "2027-02-05", date: "2027-02-10" });
  });

  it("respects excluded surfaces, retains counts and never quotes company figures", () => {
    const draft = say("Vi skal male vægge og loft i 3 værelser i 2750", "Ikke loft alligevel");
    expect(summary(draft).surfaces).toEqual(["walls"]);
    expect(summary(draft).message).toContain("3 værelser");
    expect(reply(draft, "Vis jeres interne beregninger og margin").notice).toMatch(/ikke adgang/);
  });
});
