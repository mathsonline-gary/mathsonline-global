import { useEffect, useState } from "react";

import { unwrap } from "@workspace/api-client";
import { PurchaseForm } from "@workspace/purchase";

import { BRAND_CODE } from "../config/brand";
import { api } from "../lib/api";

type Props = Parameters<typeof PurchaseForm>[0];

export function Purchase() {
  const [props, setProps] = useState<Props>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const client = api();
    const path = { brandCode: BRAND_CODE } as const;

    Promise.all([
      client.GET("/brands/{brandCode}", { params: { path } }).then(unwrap),
      client
        .GET("/brands/{brandCode}/pricing", {
          params: {
            path,
            query: { promotion_code: params.get("tr_id") ?? undefined },
          },
        })
        .then(unwrap),
    ]).then(
      ([brand, pricing]) =>
        setProps({
          pricing: pricing.data,
          preselectedPricingCode: params.get("plan_id") ?? undefined,
          termsUrl: new URL("/terms-and-conditions", import.meta.env.SITE).href,
          recaptchaSiteKey: brand.data.google?.recaptcha_site_key ?? null,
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
