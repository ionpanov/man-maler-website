import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUp, MessageCircle, ClipboardCheck } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { type Draft, type Job, nextStep, reply, summary } from "@/lib/quoteAssistant";
import { services, surfaces } from "@/lib/quoteOptions";

type Props = {
  job: Job;
  hasPhotos: boolean;
  onApply: (result: ReturnType<typeof summary>) => void;
};

// Local development has no outbound chat API. A deployed build needs explicit
// opt-in AND a configured contact backend. Any failure leaves the normal form.
export default function QuoteAssistant(props: Props) {
  const [available, setAvailable] = useState(false);
  useEffect(() => {
    if (import.meta.env.DEV) {
      setAvailable(true);
      return;
    }
    const controller = new AbortController();
    fetch("/api/quote-assistant", { signal: controller.signal, cache: "no-store" })
      .then(async (response) => response.ok && (await response.json()).enabled === true)
      .then((ready) => { if (!controller.signal.aborted) setAvailable(ready); })
      .catch(() => { /* Keep the form available even when the status check fails. */ });
    return () => controller.abort();
  }, []);

  if (!available) return null;
  return (
    <Dialog>
      <DialogTrigger className="mb-6 flex w-full items-center gap-3 rounded-2xl border border-primary/30 bg-warm-surface p-4 text-left hover:border-primary focus-visible:ring-2 focus-visible:ring-primary">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/10 text-orange-800">
          <MessageCircle aria-hidden size={21} />
        </span>
        <span className="grow">
          <strong className="block">Få hjælp til din forespørgsel</strong>
          <span className="text-sm text-stone-600">Beskriv opgaven for vores virtuelle assistent</span>
        </span>
        <ArrowRight aria-hidden size={19} className="shrink-0" />
      </DialogTrigger>
      <DialogContent className="flex h-[min(42rem,94dvh)] w-[calc(100%-1rem)] flex-col gap-0 overflow-hidden rounded-2xl border-0 bg-card p-0">
        <Conversation {...props} />
      </DialogContent>
    </Dialog>
  );
}

type Turn = { customer?: string; answer: string };
function conversationTurn(draft: Draft, notice: string, customer?: string): Turn {
  const step = nextStep(draft);
  return { customer, answer: [notice, step.question || "Tjek mit udkast. Du kan rette det i formularen, før du sender."].filter(Boolean).join(" ") };
}

function Conversation({ job, hasPhotos, onApply }: Props) {
  const [draft, setDraft] = useState<Draft>(() => ({ ...job, details: [] }));
  const [turns, setTurns] = useState<Turn[]>(() => [
    conversationTurn(draft, "Hej! Jeg er MAN MALERs virtuelle assistent. Jeg hjælper dig med at beskrive opgaven. Teamet bekræfter pris og tid."),
  ]);
  const [input, setInput] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const { question, choices } = nextStep(draft);
  const result = summary(draft);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [turns]);

  function answer(value: string) {
    if (!value.trim()) return;
    const next = reply(draft, value);
    setDraft(next.draft);
    setTurns((previous) => [...previous, conversationTurn(next.draft, next.notice, value.trim())]);
    setInput("");
    field.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <div className="border-b border-border px-5 py-4 pr-11">
        <DialogTitle className="flex items-center gap-2 font-sans text-base"><MessageCircle size={20} aria-hidden className="text-orange-800" /> MAN MALER</DialogTitle>
        <DialogDescription className="mt-1 text-xs text-stone-600">
          Virtuel assistent · Samtalen bliver her. Skriv kontaktoplysninger i formularen.
        </DialogDescription>
      </div>
      <div ref={log} className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain bg-warm-surface p-4 text-sm leading-relaxed [overflow-wrap:anywhere]">
        <div role="log" aria-label="Samtale" className="space-y-3">
          {turns.map(({ customer, answer }, index) => (
            <div key={index} className="space-y-3">
              {customer && <p className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-sm bg-stone-800 px-4 py-3 text-white"><span className="sr-only">Du. </span>{customer}</p>}
              <p className="w-fit max-w-[94%] rounded-2xl rounded-bl-sm bg-white px-4 py-3 shadow-sm"><span className="sr-only">MAN MALER. </span>{answer}</p>
            </div>
          ))}
        </div>
        {choices.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {choices.map((choice) => (
              <button type="button" className="min-h-11 rounded-2xl border border-orange-800/30 bg-white px-3 py-2 font-medium text-orange-900 hover:bg-orange-50" onClick={() => answer(choice)} key={choice}>{choice}</button>
            ))}
          </div>
        )}
        {!question && (
          <div className="space-y-2 rounded-2xl border border-border bg-white p-4">
            <h3 className="flex items-center gap-2 font-sans font-semibold"><ClipboardCheck size={18} aria-hidden /> Din opgave</h3>
            <p>{[...services, ...surfaces].filter(([key]) => result.services.includes(key) || result.surfaces.includes(key)).map(([, da]) => da).join(" · ")}</p>
            {result.postalCode && <p>Postnummer {result.postalCode}</p>}
            {result.services.includes("fraflytning") && result.accessDate && <p>Adgang fra {result.accessDate.split("-").reverse().join(".")}</p>}
            {result.date && <p>{result.services.includes("fraflytning") ? "Nøgleaflevering" : "Ønsket dato"} {result.date.split("-").reverse().join(".")}</p>}
            <p className="whitespace-pre-line">{result.message}</p>
            {!hasPhotos && !result.services.includes("b2b") && (
              <p className="text-stone-600">
                {result.services.includes("renovering")
                  ? "Ved skader kan du vedhæfte et nærbillede med mål og et billede af hele fladen i formularen."
                  : "Et billede af rummet kan hjælpe os med at vurdere opgaven. Du kan tilføje det i formularen."}
              </p>
            )}
          </div>
        )}
      </div>
      <div className="space-y-2 border-t border-border p-3">
        {!question && (
          <button type="button" disabled={Boolean(input.trim())} onClick={() => onApply(result)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-800 p-3 text-sm font-semibold text-white hover:bg-orange-900 disabled:opacity-50">
            Brug i formularen <ArrowRight aria-hidden size={17} />
          </button>
        )}
        <form className="flex min-w-0 items-center gap-2" onSubmit={(event) => { event.preventDefault(); answer(input); }}>
          <input ref={field} autoComplete="off" maxLength={500} aria-label="Besked til assistenten"
            placeholder={question ? "Skriv dit svar…" : "Tilføj en oplysning…"} value={input} onChange={(event) => setInput(event.target.value)}
            className="min-w-0 flex-1 rounded-xl border border-input bg-background p-3 text-base focus-visible:ring-2 focus-visible:ring-primary" />
          <button type="submit" disabled={!input.trim()} className="grid size-12 shrink-0 place-items-center rounded-xl bg-stone-800 text-white disabled:opacity-40" aria-label="Svar assistenten">
            <ArrowUp aria-hidden size={20} />
          </button>
        </form>
        <p className="text-center text-xs text-stone-600">Intet sendes, før du har bekræftet i formularen.</p>
      </div>
    </>
  );
}
