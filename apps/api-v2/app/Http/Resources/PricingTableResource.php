<?php

namespace App\Http\Resources;

use App\Models\Plan;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @property array{promotion_code: ?string, renewal_coupon_code: ?string, single: list<Plan>, family: list<Plan>} $resource
 */
class PricingTableResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'promotion_code' => $this->resource['promotion_code'],
            'renewal_coupon_code' => $this->resource['renewal_coupon_code'],
            'single' => PricingResource::collection($this->resource['single']),
            'family' => PricingResource::collection($this->resource['family']),
        ];
    }
}
