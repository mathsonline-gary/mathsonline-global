import { PricingTable } from "./pricing-table";
import { Recaptcha } from "./recaptcha";
import { StepHeading } from "./step-heading";
import { TermsAgreementField } from "./terms-agreement-field";
import { Button } from "@workspace/ui/components/button";
import { Field, FieldGroup, FieldLabel } from "@workspace/ui/components/field";
import { Input } from "@workspace/ui/components/input";
import type { Brand, PricingTable as Table } from "./types";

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
