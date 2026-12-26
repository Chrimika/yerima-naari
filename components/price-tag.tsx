import { ebookPrice, formatFcfa, isPromo, PRICE_FCFA, PROMO_END_LABEL } from "@/lib/offer";

/** Current price of the e-book, with the promotion while it lasts. */
export function PriceTag({ dark = true }: { dark?: boolean }) {
  const promo = isPromo();
  return (
    <div>
      <p className="flex flex-wrap items-baseline gap-x-4">
        <span className="font-display text-5xl font-bold tracking-tight">{formatFcfa(ebookPrice())}</span>
        {promo && (
          <span className={`font-display text-2xl line-through ${dark ? "text-white/45" : "text-muted/70"}`}>
            <span className="sr-only">au lieu de </span>
            {formatFcfa(PRICE_FCFA)}
          </span>
        )}
      </p>
      {promo && (
        <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-white/75" : "text-muted"}`}>
          <strong className={dark ? "text-orange-light" : "text-orange"}>Promotion jusqu&apos;au {PROMO_END_LABEL}.</strong>{" "}
          Ensuite, {formatFcfa(PRICE_FCFA)} pour tout le monde.
        </p>
      )}
    </div>
  );
}
