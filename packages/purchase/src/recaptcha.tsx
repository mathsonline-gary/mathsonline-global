const SCRIPT = "https://www.google.com/recaptcha/enterprise.js";

export function Recaptcha({ siteKey }: { siteKey: string | null }) {
  if (!siteKey) return null;

  return (
    <>
      <script async src={SCRIPT} />
      <div className="g-recaptcha" data-sitekey={siteKey} />
    </>
  );
}
