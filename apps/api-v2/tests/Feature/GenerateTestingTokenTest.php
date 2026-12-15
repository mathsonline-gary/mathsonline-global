<?php

use App\Support\TestingToken;
use Illuminate\Support\Facades\Artisan;

function mintedToken(?int $ttl = null): string
{
    Artisan::call('testing-token:generate', $ttl === null ? [] : ['--ttl' => $ttl]);

    return trim(Artisan::output());
}

test('the command prints a usable token, with the default ttl and with one given', function () {
    expect(TestingToken::verify(mintedToken()))->toBeTrue();
    expect(TestingToken::verify(mintedToken(60)))->toBeTrue();
});

test('the command runs in production', function () {
    $this->app->detectEnvironment(fn () => 'production');

    expect(TestingToken::verify(mintedToken()))->toBeTrue();
});
