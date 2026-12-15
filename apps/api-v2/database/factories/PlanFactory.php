<?php

namespace Database\Factories;

use App\Enums\PlanType;
use App\Models\Brand;
use App\Models\Plan;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Plan>
 */
class PlanFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $price = fake()->randomFloat(2, 10, 60);

        return [
            'brand_id' => Brand::factory(),
            'code' => fake()->unique()->bothify('?#'),
            'price' => $price,
            'price_original' => $price,
            'price_saved' => 0,
            'currency' => 'aud',
            'is_recurring' => true,
            'billing_period_interval' => 'month',
            'billing_period_count' => 1,
            'billing_period_extra_count' => 0,
            'installment_count' => 0,
            'student_limit' => 1,
            'type' => PlanType::Standard,
        ];
    }

    public function homeschool(): static
    {
        return $this->state(['type' => PlanType::Homeschool]);
    }

    public function testing(): static
    {
        return $this->state(['type' => PlanType::Testing]);
    }
}
