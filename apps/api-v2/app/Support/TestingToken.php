<?php

namespace App\Support;

use Illuminate\Contracts\Encryption\DecryptException;
use Illuminate\Support\Facades\Crypt;

final class TestingToken
{
    public static function generate(int $ttlSeconds = 3600): string
    {
        return Crypt::encryptString((string) json_encode(['exp' => time() + $ttlSeconds]));
    }

    public static function verify(?string $token): bool
    {
        if ($token === null || $token === '') {
            return false;
        }

        try {
            $payload = json_decode(Crypt::decryptString($token), true);
        } catch (DecryptException) {
            return false;
        }

        return is_array($payload)
            && is_int($payload['exp'] ?? null)
            && time() <= $payload['exp'];
    }
}
