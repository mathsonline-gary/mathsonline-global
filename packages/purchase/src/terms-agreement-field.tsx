import { Checkbox } from "@workspace/ui/components/checkbox";
import { Field, FieldLabel } from "@workspace/ui/components/field";

export function TermsAgreementField({
  marketingWebsite,
}: {
  marketingWebsite: string;
}) {
  return (
    <Field orientation="horizontal" className="py-4">
      <Checkbox id="agreement" name="agreement" />
      <FieldLabel htmlFor="agreement" className="font-normal">
        I have read and agree to the{" "}
        <a
          href={`${marketingWebsite}/termsconditions`}
          target="_blank"
          rel="noreferrer"
          className="text-primary underline underline-offset-4"
        >
          Terms and Conditions
        </a>
      </FieldLabel>
    </Field>
  );
}
