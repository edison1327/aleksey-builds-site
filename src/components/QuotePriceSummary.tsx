import { Calculator } from "lucide-react";
import { describeQuotePrice, formatPEN, type StoredQuotePrice } from "@/lib/excavatorPricing";

/** Price block of a quote: what was priced, how the amount was reached and the total. Renders nothing without a total. */
const QuotePriceSummary = ({ price }: { price: StoredQuotePrice }) => {
  if (price.quote_total == null) return null;
  const detail = describeQuotePrice(price);
  return (
    <div className="rounded-lg border border-primary/20 bg-primary/5 p-4 space-y-2">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <Calculator className="h-4 w-4 text-primary" />
        Precio de la cotización
      </div>
      {price.quote_rate_name && <p className="text-sm font-medium break-words">{price.quote_rate_name}</p>}
      {detail && <p className="text-xs text-muted-foreground">{detail}</p>}
      <dl className="space-y-1 pt-1 text-sm">
        {price.quote_tax != null && (
          <>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd>{formatPEN(Number(price.quote_subtotal ?? 0))}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">IGV (18%)</dt>
              <dd>{formatPEN(Number(price.quote_tax))}</dd>
            </div>
          </>
        )}
        <div className="flex justify-between gap-4 border-t border-primary/20 pt-2 font-bold text-primary">
          <dt>Total{price.quote_tax == null ? " (IGV incluido)" : ""}</dt>
          <dd>{formatPEN(Number(price.quote_total))}</dd>
        </div>
      </dl>
    </div>
  );
};

export default QuotePriceSummary;
