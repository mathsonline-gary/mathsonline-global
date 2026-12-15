<?php

namespace App\Models;

use Database\Factories\RenewalCouponFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'brand_id',
    'campaign_id',
    'code',
    'expires_at',
    'redeemed_at',
])]
class RenewalCoupon extends Model
{
    /** @use HasFactory<RenewalCouponFactory> */
    use HasFactory;

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'expires_at' => 'datetime',
            'redeemed_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<Campaign, $this>
     */
    public function campaign(): BelongsTo
    {
        return $this->belongsTo(Campaign::class);
    }

    public function isRedeemable(): bool
    {
        return $this->expires_at->isFuture() && $this->redeemed_at === null;
    }

    public static function resolve(Brand $brand, ?string $code): ?self
    {
        $coupon = $code === null
            ? null
            : $brand->renewalCoupons()->where('code', $code)->first();

        return $coupon?->isRedeemable() ? $coupon : null;
    }
}
