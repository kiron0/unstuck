---
title: The lock with a long number
level: medium
topic: fast-powers
added: 2026-12-31T01:30:00+06:00
summary: Each pull of a lever multiplies the number on a lock. The number of pulls has up to 100,000 digits. What does it show?
time: 1
memory: 256
samples: 2
notes:
  - The lock shows 1, 3, 9 and then 27 - 20 = 7. After 12 pulls, it shows 1 again.
  - All numbers on this lock are remainders of 10, and 5 times an odd number always ends with 5.
hints:
  - Suppose that you know what the lock shows after 12 pulls. How do you get the result for 120 pulls without starting again?
  - Take the tenth power of the number. And what about 123 pulls? Then three more pulls follow. So one more digit at the end means a tenth power and a few extra pulls.
  - Read the number of pulls from left to right, digit by digit. For each digit, take the tenth power of the result, multiply by a as often as the digit says, and always keep the remainder.
quiz:
  options: [strings, number-theory, bits]
  tell: >-
    Something is multiplied by itself a huge number of times. The digits of this number tell you how to build the result from a few large jumps.
thinking:
  limits: >-
    A number with 100,000 digits is far beyond everything that you can count. Even the usual way with halving needs a number type that can hold it. But 100,000 digits are only 100,000 small steps.
  slow: >-
    Pull the lever again and again and keep the remainder. This is fine for a few million pulls.
  pattern: >-
    Writing one more digit makes a number ten times as large and adds the digit. In the exponent, ten times as large means a tenth power, and adding means multiplying.
  build: >-
    Begin with the result 1. For each digit from left to right, replace the result by its tenth power, and multiply it by the power of a for this digit. Take the remainder after every single multiplication. Small powers up to 10 can be computed with a short loop or by squaring.
  corners: >-
    If m is 1, the lock can only show 0. The number a can be larger than m, so take its remainder first, or the products become too large. A digit 0 means only the tenth power. The result can become 0 and then stays 0.
complexity:
  time: O(d)
  space: O(d)
  why: Here d is the number of digits. Each digit needs a fixed number of multiplications.
method:
  name: Exponent digit by digit
  spot:
    - A power with a remainder
    - The exponent is given as a long text
    - It does not fit into any normal number
  steps:
    - Start with 1.
    - Take the next digit from the left.
    - Raise the result to the tenth power.
    - Multiply by the base as often as the digit says.
  why: >-
    After some digits, let e be the number that they form, and let the result be the remainder of a to the power of e. With the next digit z, the number becomes 10 × e + z. And a to the power of 10 × e + z is the tenth power of a to the power of e, times a to the power of z. So the step is right. Taking remainders in between is allowed, because the remainder of a product depends only on the remainders of its factors. At the end, all digits are read, and e is the full number of pulls.
ways:
  - name: Pull again and again
    time: O(b)
    note: Only for small numbers of pulls. Good for testing.
  - name: Large numbers and halving
    time: O(d²)
    note: Many languages have a type for huge numbers, but turning a long text into one can be slow.
  - name: Digit by digit
    time: O(d)
    note: Only small numbers, and the text is read once.
tips:
  - The same idea works for remainders of long numbers. For each digit, multiply the remainder by 10 and add the digit.
  - Check the largest product before you code. Both factors are below m, so m × m must fit into your number type.
  - Reading from the right works too. Then a itself is raised to the tenth power after each digit.
twists:
  - change: The number of pulls is written in the binary system.
    then: Square the result for each digit, and multiply by a if the digit is 1. This is the usual fast power.
  - change: The number of pulls is itself a power, like 7 to the power of 1,000,000.
    then: If m is a prime, the results repeat after m - 1 pulls, so work with the remainder of the exponent.
  - change: You want to know when the lock shows 1 again.
    then: Find the length of the round by trying the divisors of the number of values that share no factor with m.
practice:
  name: Super Pow
  url: https://leetcode.com/problems/super-pow/
bug:
  hints:
    - In the samples, a is a small number.
    - If a is 1,000,000,000, how large does the first product get? Can your number type hold it exactly?
  broken: 'const step = a'
  fixed: 'const step = a % m'
  why: The number a can be much larger than m. In the broken program, products of a with itself can have more than 16 digits. Such numbers are rounded, so their remainder is wrong.
---
An old lock has a display with a number, a lever and a wheel with `m` positions. At first, the display shows 1. Each pull of the lever multiplies the number by `a`. The display then shows only the remainder after dividing by `m`.

A note on the wall says how often you have to pull the lever. This number `b` is so long that nobody could ever do it.

What would the display show at the end?

## Input

The first line has `a` and `m`. The second line has the number of pulls `b`.

## Output

Print the number on the display after `b` pulls.

## Limits

- `1 ≤ a ≤ 1,000,000,000`
- `1 ≤ m ≤ 90,000,000`
- `b` is at least `1`, has at most `100,000` digits and does not begin with `0`
