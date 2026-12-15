<?php

namespace App\Models;

use Database\Factories\PromotionFactory;
use Illuminate\Contracts\Database\Query\Builder;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'brand_id',
    'campaign_id',
    'code',
    'expires_at',
])]
class Promotion extends Model
{
    /** @use HasFactory<PromotionFactory> */
    use HasFactory;

    public const NONCE_REQUIRED_CODE = 'ORIG';

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'expires_at' => 'datetime',
        ];
    }

    /**
     * @return BelongsTo<Campaign, $this>
     */
    public function campaign(): BelongsTo
    {
        return $this->belongsTo(Campaign::class);
    }

    public static function resolve(Brand $brand, ?string $code, ?string $nonceCode): ?self
    {
        if ($code === null) {
            return null;
        }

        $promotion = $brand->promotions()
            ->where('code', $code)
            ->where(fn (Builder $query) => $query->whereNull('expires_at')->orWhere('expires_at', '>', now()))
            ->first();

        if ($promotion === null) {
            return null;
        }

        return $promotion->code === self::NONCE_REQUIRED_CODE && ! $brand->verifyNonceCode($nonceCode)
            ? null
            : $promotion;
    }
}
