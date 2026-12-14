import { PricingTable } from "./pricing-table";
import { Recaptcha } from "./recaptcha";
import { StepHeading } from "./step-heading";
import { TermsAgreementField } from "./terms-agreement-field";
import { Button } from "@workspace/ui/components/button";
import { Field, FieldGroup, FieldLabel } from "@workspace/ui/components/field";
import { Input } from "@workspace/ui/components/input";
import type { Brand, PricingTable as Table } from "./types";

/**
 * The new-order form, ported from membership's `orders/create/new.blade.php`:
 * two numbered steps — choose a membership, then enter your details.
 *
 * Shared by the three flows membership serves from that same blade — plain new
 * order, homeschool half-price and AWE. What differs is the sidebar and the
 * plans, never the form.
 *
 * Both steps sit inside the `<form>`, where membership leaves its plan grid
 * outside and posts the choice through a hidden input, because the radio group
 * already is the field.
 *
 * Markup only: no `onSubmit`, no validation, no submission — those land with
 * the flow's logic. The reCAPTCHA widget is real and puts its token in the
 * form; nothing reads it yet.
 */
export function PurchaseForm({
  brand,
  pricing,
  preselectedPricingCode,
}: {
  brand: Brand;
  pricing: Table;
  preselectedPricingCode?: string;
}) {
  return (
    <form className="space-y-4">
      <section>
        <StepHeading step={1}>Choose Membership</StepHeading>
        <PricingTable
          pricing={pricing}
          preselectedPricingCode={preselectedPricingCode}
        />
      </section>

      <section>
        <StepHeading step={2}>Enter Your Details</StepHeading>

        <FieldGroup className="gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="first-name">First name</FieldLabel>
              <Input
                id="first-name"
                name="first_name"
                autoComplete="given-name"
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="last-name">Last name</FieldLabel>
              <Input
                id="last-name"
                name="last_name"
                autoComplete="family-name"
              />
            </Field>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="email">Email address</FieldLabel>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="email-confirmation">
                Confirm email
              </FieldLabel>
              <Input
                id="email-confirmation"
                name="email_confirmation"
                type="email"
              />
            </Field>
          </div>
        </FieldGroup>
      </section>

      <TermsAgreementField marketingWebsite={brand.marketing_website} />

      <Recaptcha siteKey={brand.google?.recaptcha_site_key ?? null} />

      <Button type="submit" size="lg" className="w-full px-8">
        Register
      </Button>
    </form>
  );
}
