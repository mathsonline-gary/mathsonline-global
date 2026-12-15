import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from "@workspace/ui/components/field";
import {
  RadioGroup,
  RadioGroupItem,
} from "@workspace/ui/components/radio-group";

import type { Pricing, PricingTable as Table } from "./types";
import { formatPrice } from "./format-price";

const GROUPS = [
  { key: "single", title: "Single Membership" },
  { key: "family", title: "Family Membership" },
] as const;

function billingCaption(pricing: Pricing): string {
  const { interval, count, extra_count: extraCount } = pricing.billing_period;

  if (pricing.recurring) {
    return count === 1 ? `per ${interval}` : `every ${count} ${interval}s`;
  }

  const total = count + extraCount;
  const period = `${total} ${total === 1 ? interval : `${interval}s`}`;

  return pricing.installment_count > 0
    ? `${pricing.installment_count} payments over ${period}`
    : `for ${period}`;
}

function defaultCode(
  pricing: Table,
  preselectedPricingCode?: string,
): string | undefined {
  const wanted = preselectedPricingCode?.toUpperCase();
  const match = wanted
    ? [...pricing.single, ...pricing.family].find(
        (option) => option.code.toUpperCase() === wanted,
      )
    : undefined;

  return (match ?? pricing.single[0])?.code;
}

export function PricingTable({
  pricing,
  preselectedPricingCode,
}: {
  pricing: Table;
  preselectedPricingCode?: string;
}) {
  const selected = defaultCode(pricing, preselectedPricingCode);

  return (
    <RadioGroup
      defaultValue={selected}
      className="gap-6"
      aria-label="Membership plan"
    >
      {GROUPS.map((group) => (
        <div key={group.key}>
          <h3 className="mb-4 font-semibold">{group.title}</h3>

          <div className="flex flex-col items-stretch gap-2 md:flex-row md:gap-4">
            {pricing[group.key].map((option) => (
              <div key={option.code} className="flex-1">
                <FieldLabel htmlFor={option.code} className="h-full">
                  <Field orientation="horizontal" className="h-full">
                    <FieldContent>
                      <div className="text-3xl font-bold">
                        {formatPrice(option.price, option.currency)}
                      </div>
                      <FieldDescription>
                        {billingCaption(option)}
                      </FieldDescription>

                      {option.price_original > option.price ? (
                        <p className="text-muted-foreground line-through">
                          {formatPrice(option.price_original, option.currency)}
                        </p>
                      ) : null}

                      {option.price_saved > 0 ? (
                        <p className="text-lg text-destructive">
                          Save{" "}
                          {formatPrice(option.price_saved, option.currency)}
                        </p>
                      ) : null}
                    </FieldContent>

                    <RadioGroupItem value={option.code} id={option.code} />
                  </Field>
                </FieldLabel>
              </div>
            ))}
          </div>
        </div>
      ))}
    </RadioGroup>
  );
}
