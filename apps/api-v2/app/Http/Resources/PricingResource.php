<?php

namespace App\Http\Resources;

use App\Models\Plan;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Str;

/**
 * @mixin Plan
 */
class PricingResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'code' => $this->code,
            'price' => $this->price,
            'price_original' => $this->price_original,
            'price_saved' => $this->price_saved,
            'currency' => Str::upper($this->currency),
            'recurring' => $this->is_recurring,
            'student_limit' => $this->student_limit,
            'billing_period' => [
                'interval' => $this->billing_period_interval,
                'count' => $this->billing_period_count,
                'extra_count' => $this->billing_period_extra_count,
            ],
            'installment_count' => $this->installment_count,
        ];
    }
}
