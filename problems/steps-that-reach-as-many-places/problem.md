---
title: Steps that reach as many places
level: hard
topic: number-theory
added: 2027-01-01T20:16:00+06:00
summary: A dancer jumps around a ring with a fixed step. How many steps reach just as many places as this one?
time: 2
memory: 256
samples: 2
notes:
  - With the step 4 on 10 places, the dancer visits 0, 4, 8, 2, 6, so 5 places. The steps 2, 4, 6 and 8 all visit 5 places.
  - With the step 5 on 7 places, all 7 places are visited. All steps except 0 do this. The step 0 stays at one place, and no other step does the same.
hints:
  - On how many places do you land with the step a on a ring with m places? Try m = 12 with the steps 2, 3, 4 and 5. What do they have in common with 12?
  - The dancer visits m divided by g places, where g is the greatest common divisor of a and m. So which steps b are you looking for?
  - You need all b whose greatest common divisor with m is also g. Write b as g × c. What must be true for c and m / g?
quiz:
  options: [fast-powers, graphs, bits]
  tell: >-
    Jumps around a ring depend only on a greatest common divisor. Counting numbers without a common divisor needs the prime factors of one number.
thinking:
  limits: >-
    The ring can have 10,000,000,000 places, so going through all steps is too slow. But the prime factors of such a number are found with at most 100,000 divisions, also for 50 questions.
  slow: >-
    For each step, compute the greatest common divisor with m and compare it.
  pattern: >-
    The number of visited places depends only on the greatest common divisor. So you count the numbers with a fixed divisor. After dividing by it, you count numbers that share nothing with another number.
  build: >-
    Compute g, the greatest common divisor of a and m, and let k be m / g. Then count the numbers from 0 to k - 1 that have no common divisor with k except 1. This is the function of Euler. Start with k. For each prime factor p of k, take away the p-th part of what is left. Find the prime factors by trying divisors up to the square root.
  corners: >-
    The step can be 0. Then the dancer stays at one place, and only the step 0 does this. A prime factor can appear several times but counts only once. After all small divisors, one large prime factor can be left. The numbers are larger than usual whole numbers in some languages.
complexity:
  time: O(t × √m)
  space: O(1)
  why: For each of the t questions, divisors up to the square root of m are tried.
method:
  name: Count what shares no divisor
  spot:
    - Jumps go around a ring
    - Only the greatest common divisor matters
    - Numbers without a common divisor are counted
  steps:
    - Find the greatest common divisor g.
    - Divide the ring by g.
    - Find the prime factors of the rest.
    - For each one, take away its part.
  why: >-
    The dancer is back at the start after the smallest number of jumps j for which j × a is a multiple of m. This is the case for j = m / g, and until then no place comes twice. So a step b visits as many places exactly when its greatest common divisor with m is g too. Such a b is a multiple of g, so b = g × c with c from 0 to k - 1. The common divisor is exactly g when c and k share nothing. Among the numbers from 0 to k - 1, every p-th one is a multiple of the prime factor p. And for different prime factors, these parts are independent of each other. So each prime factor takes away exactly its part of what is left.
ways:
  - name: Check all steps
    time: O(m × log(m))
    note: For rings with up to about 1,000,000 places. Good for testing.
  - name: Prime factors by trying divisors
    time: O(√m)
    note: Fast enough for numbers up to about 1,000,000,000,000.
  - name: Divide only by primes
    time: O(√m / log(m))
    note: Prepare all primes up to 100,000 once. This helps if there are thousands of questions.
tips:
  - For jumps around a ring, always ask for the greatest common divisor of the step and the size.
  - When you have found a divisor, divide by it as long as you can. Then each divisor that is found later is a prime.
  - To take away the p-th part without fractions, subtract the value divided by p. It always divides evenly.
twists:
  - change: How many steps visit at least half of all places?
    then: Then g is 1 or 2. Count the steps for both cases and add them.
  - change: For each number of places, the number of steps is asked.
    then: Go through all divisors of m. For each divisor k, the count is the function of Euler for k. All counts together give m.
  - change: The dancer uses two different steps in any order.
    then: Then the places with a multiple of the common divisor of both steps and m can be reached.
practice:
  name: Same GCDs
  url: https://codeforces.com/problemset/problem/1295/D
bug:
  hints:
    - In the samples, no prime factor appears twice after dividing by the common divisor.
    - Take a ring with 8 places and the step 1. The steps 1, 3, 5 and 7 are right. Which number is treated like a prime in the broken code?
  broken: 'if (rest % factor === 0) rest /= factor'
  fixed: 'while (rest % factor === 0) rest /= factor'
  why: A prime factor must be removed completely. The broken line removes it only once, so the rest still holds it and is later taken for a new prime.
---
On a dance floor, `m` places form a ring. They are numbered from `0` to `m - 1`. A dancer starts at place `0` and always jumps `a` places forward around the ring. So from place `p`, the next place is the remainder of `p + a` after dividing by `m`. The dancer stops when a place comes up for the second time.

The step `a` can be any number from `0` to `m - 1`. Different steps can visit different numbers of places.

For a given `a`, how many steps from `0` to `m - 1` visit exactly as many places as `a`? Count `a` itself too. Answer `t` questions.

## Input

The first line has `t`. Each of the next `t` lines has `a` and `m`.

## Output

Print `t` lines, the answer to each question.

## Limits

- `1 ≤ t ≤ 50`
- `1 ≤ m ≤ 10,000,000,000` and `0 ≤ a < m`
