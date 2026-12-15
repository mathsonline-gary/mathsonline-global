<?php

use App\Http\Controllers\BrandController;
use App\Http\Controllers\PricingController;
use Illuminate\Support\Facades\Route;

Route::get('brands/{brand:code}', [BrandController::class, 'show'])->name('brands.show');

Route::get('brands/{brand:code}/pricing', [PricingController::class, 'show'])->name('brands.pricing.show');
