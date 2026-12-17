import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { PRICES_COMMON, PRICE_PATH } from "@/lib/prices";

// Keep the labels, units and VAT-inclusive prices in sync with the main price list.
const [walls, ceiling, filling, felt, wallpaper, finish, skirting, door] = PRICES_COMMON;
const rates = { walls, ceiling, filling, felt, wallpaper, finish, skirting, door };

type Props = {
  heading: string;
  children: ReactNode;
  prices: Array<keyof typeof rates>;
  service: "indvendig" | "fraflytning" | "renovering" | "erhverv";
  action: string;
};

export default function LocalQuote({ heading, children, prices, service, action }: Props) {
  return (
    <section id="priser" aria-labelledby="local-quote-title" className="scroll-mt-24 bg-card px-6 py-12 md:py-16">
      <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-12">
        <div>
          <h2 id="local-quote-title" className="mb-4 font-display text-2xl font-semibold text-card-foreground md:text-3xl">
            {heading}
          </h2>
          <div className="space-y-4 leading-relaxed text-muted-foreground">{children}</div>
        </div>
        <div className="min-w-0 rounded-2xl border border-border bg-warm-surface p-5 md:p-6">
          <h3 className="text-lg font-semibold">Vejledende malerpriser inkl. 25 % moms</h3>
          <dl className="my-3 divide-y divide-border">
            {prices.map((key) => (
              <div key={key} className="flex flex-wrap justify-between gap-x-3 gap-y-1 py-3">
                <dt>{rates[key].work}</dt>
                <dd className="whitespace-nowrap font-semibold tabular-nums">{rates[key].unit}</dd>
              </div>
            ))}
          </dl>
          {service === "renovering" && (
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">Vi beregner en samlet pris på renoveringen ud fra dine valg.</p>
          )}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link to={"/kontakt?opgave=" + service} className="rounded-lg bg-primary px-4 py-3 text-center font-semibold text-primary-foreground hover:bg-cta-hover">
              {action}
            </Link>
            <Link to={PRICE_PATH} className="py-2 font-medium text-primary hover:underline">Alle malerpriser →</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
