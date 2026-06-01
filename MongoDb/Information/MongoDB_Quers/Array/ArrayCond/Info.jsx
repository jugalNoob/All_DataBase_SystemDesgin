$cond vs $switch
$cond
{
  $cond: {
    if: condition,
    then: value1,
    else: value2
  }
}

Use when there are only 2 outcomes.

Pass / Fail
Active / Inactive
Premium / Normal
$switch
{
  $switch: {
    branches: [...],
    default: ...
  }
}

Use when there are many outcomes.

A+
A
B
C
F
Interview Summary
$cond
→ IF ELSE
→ Single condition

$switch
→ IF ELSE IF ELSE
→ Multiple conditions

Often used with:
$project
$map
$filter
$group

A common advanced interview pattern is:

$map + $cond

or

$map + $switch

to transform every element inside an array based on conditions.