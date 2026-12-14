const SCRIPT = "https://www.google.com/recaptcha/enterprise.js";

/**
 * The brand's reCAPTCHA Enterprise checkbox.
 *
 * Google renders into the `.g-recaptcha` element and leaves the token in a hidden
 * `<textarea name="g-recaptcha-response">` inside the enclosing `<form>`. Nothing reads it yet.
 *
 * A plain `async` script rather than a framework's loader: React 19 hoists it into `<head>` and
 * loads it once however many widgets render, which keeps this package free of `next/*` and `astro:*`.
 */
export function Recaptcha({ siteKey }: { siteKey: string | null }) {
  if (!siteKey) return null;

  return (
    <>
      <script async src={SCRIPT} />
      <div className="g-recaptcha" data-sitekey={siteKey} />
    </>
  );
}
