---
title: Tiles for no rectangle
level: hard
topic: number-theory
added: 2026-12-31T03:30:00+06:00
summary: Can a huge number of tiles be laid as a rectangle, or only as a single row? Decide it for up to 1,000 numbers.
time: 2
memory: 256
samples: 2
notes:
  - The numbers 7 and 13 can only be split into 1 and themselves. For 12, there is 3 × 4, for example, and for 91, there is 7 × 13.
  - A single tile is a row. The number 1,000,000,007 cannot be split either.
hints:
  - When can you lay n tiles as a rectangle with at least two rows and two columns? What kind of numbers are left?
  - The numbers are far too large to try all divisors. But there is a fact about primes p. If you raise a number a to the power of p - 1, the remainder after dividing by p is 1, if p does not divide a. Can you use this as a test?
  - Some numbers pass this test although they are not primes. So look more closely. Go to the power of p - 1 by squaring step by step. For a prime, the value before the first 1 must be p - 1. A few fixed values of a are enough for all numbers in the limits.
quiz:
  options: [fast-powers, bits, hashing]
  tell: >-
    The question is whether a number has any divisor besides 1 and itself. For huge numbers, facts about remainders replace the search for divisors.
thinking:
  limits: >-
    The numbers go up to 1,000,000,000,000,000,000. Trying divisors up to the square root takes 1,000,000,000 steps for a single number. A power with such an exponent needs only about 60 squarings.
  slow: >-
    Try all divisors from 2 to the square root. This is fine for numbers up to about 1,000,000,000,000.
  pattern: >-
    Primes behave in a special way when you compute powers with remainders. A number that breaks this rule cannot be a prime, even if you do not know any of its divisors.
  build: >-
    First check small primes as divisors, which also handles small numbers. Write n - 1 as an odd number times 2 several times. For each base a from the first twelve primes, compute a to the power of the odd number. If this is 1 or n - 1, the base says nothing against n. Otherwise, square it step by step. If n - 1 shows up, this is fine as well. If not, n is not a prime. If no base speaks against n, it is a prime.
  corners: >-
    A single tile counts as a row, although 1 is not a prime. The number 2 is even but still a prime. Products of two numbers have up to 36 digits, so you need a type for large numbers. If n is one of the bases itself, decide it before the test.
complexity:
  time: O(q × log n)
  space: O(1)
  why: Each number needs at most 12 powers, and each power takes about 60 squarings and 60 multiplications.
method:
  name: Powers and square roots of 1 (Miller-Rabin)
  spot:
    - Is a huge number a prime
    - Trying divisors is too slow
    - You do not need the divisors themselves
  steps:
    - Handle small divisors first.
    - Take all factors 2 out of n - 1.
    - Raise each base to the odd part.
    - Square and look for n - 1 before 1.
  why: >-
    If n is a prime, a to the power of n - 1 gives 1. Go back from there by taking square roots. For a prime n, only 1 and n - 1 give 1 when they are squared, because n would have to divide (x - 1) × (x + 1). So the row of squares is either 1 from the beginning, or it contains n - 1. If both are wrong for some base, n is not a prime, and this is certain. The other way round, a number that is not a prime could pass for some bases. But it was checked by computer that no such number below about 3 × 10²³ passes for all of the first 12 primes, so within our limits the answer is always right.
ways:
  - name: Try all divisors
    time: O(√n)
    note: Certain and simple. Good for testing with small numbers.
  - name: One power for each base (test of Fermat)
    time: O(log n)
    note: Shorter, but some numbers fool it for almost every base.
  - name: Powers and square roots of 1
    time: O(log n)
    note: A few more lines, and always right within the limits.
tips:
  - Remember the number 561 = 3 × 11 × 17. It passes the simple test with powers for all bases that share no divisor with it.
  - "In C++, use __int128 for the products. In TypeScript, use BigInt, and write the numbers with an n, like 2n."
  - Check divisors like 2, 3, 5 and 7 first. This sorts out most numbers at once and saves a lot of time.
twists:
  - change: You also want a divisor if there is one.
    then: Use a method with a random walk of remainders, which meets itself after about the fourth root of n steps (Pollard rho).
  - change: You want the next prime after n.
    then: Test n + 1, n + 2 and so on. On average, one of about 40 numbers of this size is a prime.
  - change: There are 1,000,000 numbers, but all of them are small.
    then: Cross out multiples in a table once, and then each question is a single look.
practice:
  name: Prime or Not
  url: https://www.spoj.com/problems/PON/
bug:
  hints:
    - The samples have only numbers for which a simple power test is enough.
    - Try 56,052,361, which is 211 × 421 × 631. What does the program say?
  broken: 'let power = raise(base, n - 1n, n)'
  fixed: 'let power = raise(base, odd, n)'
  why: The broken line jumps directly to the power of n - 1 and only checks whether it is 1. Some numbers give 1 there for every base, although they are not primes. The way to this 1, with its square roots, must be checked.
---
A floor layer gets boxes with square tiles, and each box has a very large number of tiles. All tiles of a box should be laid without a gap as one rectangle.

Some numbers are bad for this. With 7 tiles, for example, only a single row is possible. With 12 tiles, you can have 3 rows with 4 tiles each.

For each box, find out whether a rectangle with at least two rows and at least two columns is possible.

## Input

The first line has `q`, the number of boxes. Each of the next `q` lines has the number of tiles in one box.

## Output

For each box, print `rectangle` if such a rectangle is possible, and `row` if only a single row is possible. Each answer goes on its own line.

## Limits

- `1 ≤ q ≤ 1,000`
- the number of tiles in each box is from `1` to `1,000,000,000,000,000,000`
