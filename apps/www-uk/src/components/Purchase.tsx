import { useEffect, useState } from "react";

import { unwrap } from "@workspace/api-client";
import { PurchaseForm } from "@workspace/purchase";
import { RECAPTCHA_SITE_KEY } from "astro:env/client";

import { BRAND_CODE } from "../config/brand";
import { api } from "../lib/api";

type Props = Parameters<typeof PurchaseForm>[0];

export function Purchase() {
  const [props, setProps] = useState<Props>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    // Brand settings rarely change, so they come from config, not GET /brands/{brandCode}.
    api()
      .GET("/brands/{brandCode}/pricing", {
        params: {
          path: { brandCode: BRAND_CODE },
          query: { promotion_code: params.get("tr_id") ?? undefined },
        },
      })
      .then(unwrap)
      .then(
        (pricing) =>
          setProps({
            pricing: pricing.data,
            preselectedPricingCode: params.get("plan_id") ?? undefined,
            termsUrl: new URL("/terms-and-conditions", import.meta.env.SITE)
              .href,
            recaptchaSiteKey: RECAPTCHA_SITE_KEY ?? null,
          }),
        (error: unknown) => {
          console.error(error);
          setFailed(true);
        },
      );
  }, []);

  if (failed) {
    return (
      <p role="alert">
        We couldn't load the membership options. Please refresh the page.
      </p>
    );
  }

  if (!props) return <p aria-busy="true">Loading membership options…</p>;

  return <PurchaseForm {...props} />;
}
