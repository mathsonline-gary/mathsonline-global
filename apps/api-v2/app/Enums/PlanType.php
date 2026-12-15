<?php

namespace App\Enums;

enum PlanType: int
{
    case Standard = 1;
    case Homeschool = 2;
    case Custom = 3;
    case Deprecated = 4;
    case Testing = 5;
}
