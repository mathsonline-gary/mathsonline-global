<?php

namespace App\Http\Controllers;

use App\Enums\PlanType;
use App\Http\Resources\PricingTableResource;
use App\Models\Brand;
use App\Models\Campaign;
use App\Models\Plan;
use App\Models\Promotion;
use App\Models\RenewalCoupon;
use App\Support\TestingToken;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;

class PricingController extends Controller
{
    public function show(Request $request, Brand $brand): PricingTableResource
    {
        $type = $request->boolean('homeschool')
            ? PlanType::Homeschool
            : PlanType::Standard;

        if ($brand->testing_plans_enabled && TestingToken::verify($this->queryString($request, 'testing_token'))) {
            $testing = $this->group($brand->plans()->where('type', PlanType::Testing)->get());

            if ($testing !== null) {
                return new PricingTableResource([
                    'promotion_code' => null,
                    'renewal_coupon_code' => null,
                    ...$testing,
                ]);
            }
        }

        $promotion = Promotion::resolve(
            $brand,
            $this->queryString($request, 'promotion_code'),
            $this->queryString($request, 'nonce_code'),
        );

        $coupon = RenewalCoupon::resolve($brand, $this->queryString($request, 'renewal_coupon_code'));

        $ladder = array_values(array_filter([
            $coupon === null ? null : [$coupon->campaign, null, $coupon->code],
            $promotion === null ? null : [$promotion->campaign, $promotion->code, null],
            [$brand->campaigns()->where('code', Campaign::DEFAULT_CODE)->first(), null, null],
        ]));

        foreach ($ladder as [$campaign, $promotionCode, $renewalCouponCode]) {
            if ($campaign === null) {
                continue;
            }

            $groups = $this->group($campaign->plans()->where('type', $type)->get());

            if ($groups !== null) {
                return new PricingTableResource([
                    'promotion_code' => $promotionCode,
                    'renewal_coupon_code' => $renewalCouponCode,
                    ...$groups,
                ]);
            }
        }

        abort(500, "Brand {$brand->code} has no complete default pricing.");
    }

    /**
     * @param  Collection<int, Plan>  $plans
     * @return array{single: list<Plan>, family: list<Plan>}|null
     */
    private function group(Collection $plans): ?array
    {
        $sorted = $plans->sortBy(
            fn (Plan $plan): array => [$plan->period_in_days, $plan->installment_count]
        );

        $single = $sorted->where('student_limit', 1)->values()->all();
        $family = $sorted->where('student_limit', '>', 1)->values()->all();

        if ($single === [] || $family === []) {
            return null;
        }

        return ['single' => $single, 'family' => $family];
    }

    private function queryString(Request $request, string $key): ?string
    {
        $value = $request->query($key);

        return is_string($value) && $value !== '' ? $value : null;
    }
}
