---
title: A floor for the ballroom
level: medium
topic: number-theory
added: 2026-12-31T12:20:00+06:00
summary: A gigantic number of tiles is given by its prime factors. Find the number, the sum and the product of all its divisors.
time: 2
memory: 256
samples: 2
notes:
  - There are 2 × 2 × 3 = 12 tiles. The divisors are 1, 2, 3, 4, 6 and 12. Their sum is 28, and their product is 1,728.
  - The number of tiles is 5, and its divisors are 1 and 5.
hints:
  - Every divisor uses each prime some number of times, from 0 up to its power. How many choices are there in total?
  - Add the primes one after another. When a new prime p with the power e comes, each old divisor can be multiplied by 1, p, p × p and so on. What happens to the number and the sum of the divisors?
  - The number is multiplied by e + 1, and the sum by 1 + p + p² and so on. For the product, each old divisor appears e + 1 times, and each group of new factors appears once for each old divisor.
quiz:
  options: [prefix-sums, dynamic-programming, bits]
  tell: >-
    The question is about divisors, and the number is given by its primes. Each prime can be treated alone, and the results are multiplied.
thinking:
  limits: >-
    There can be 70,000 primes, each with a power of up to 1,000,000. The number itself would have more digits than you could ever print. So you must work with the primes only, and about 20 steps for a power are fine.
  slow: >-
    Compute the number, and test all smaller numbers as divisors. This works for numbers up to about 1,000,000.
  pattern: >-
    Divisors are built from independent choices, one for each prime. Whatever is counted or added over all divisors can be split into one factor for each prime.
  build: >-
    Keep the number, the sum and the product for the primes so far, beginning with 1, 1 and 1. For a new prime p with the power e, compute the new product first. It is the old product to the power of e + 1, times p to the power of e × (e + 1) / 2 × old number. Then multiply the sum by 1 + p + ... + p to the power of e, and the number by e + 1. For this sum, use the short formula with a division, which becomes a multiplication by the inverse.
  corners: >-
    The number of divisors is used as an exponent. There, you may not take the remainder for 1,000,003, but for 1,000,002, because powers repeat after 1,000,002 steps. So keep the number twice, with two different remainders. The value e × (e + 1) / 2 is up to 500,000,500,000, so take its remainder before you multiply.
complexity:
  time: O(m log v)
  space: O(m)
  why: Here v is about 1,000,000. Each prime needs a few powers, and each power takes about 20 steps.
method:
  name: One factor for each prime
  spot:
    - Something over all divisors of a number
    - The prime factors are known
    - The number itself is gigantic
  steps:
    - Begin with the number 1 and its only divisor.
    - Add one prime with its power.
    - Update the product, the sum and the number.
    - Reduce exponents by p - 1, and all else by p.
  why: >-
    Every divisor of the new number is an old divisor times one power of the new prime, and in only one way. So the number of divisors is multiplied by e + 1. In the sum, you can take out the common factor, and the sum of the powers is left. For the product, list all pairs of an old divisor and a power. Each old divisor stands in e + 1 pairs, so the old product appears e + 1 times. Each power stands in as many pairs as there are old divisors. Multiplying all powers of p from 0 to e gives p to the power of e × (e + 1) / 2. By the little theorem of Fermat, exponents can be reduced by 1,000,002, because no factor is a multiple of 1,000,003.
ways:
  - name: Test all numbers
    time: O(v)
    note: Here v is the number of tiles. Good for testing with small numbers.
  - name: Product from the number of divisors
    time: O(m log v)
    note: The divisors form pairs whose product is the number itself. So the product is the number to the power of half the count. You have to be careful if the count is odd.
  - name: Prime by prime
    time: O(m log v)
    note: All three values in one loop, and no special cases.
tips:
  - Remember the two different remainders. Values are reduced by the prime, but exponents by the prime minus 1.
  - If a formula has a division, multiply by the inverse. For a prime p, the inverse of x is x to the power of p - 2.
  - Test number theory with small numbers first. You can check the divisors of 12 or 36 on paper.
twists:
  - change: You want the sum of the squares of all divisors.
    then: Replace p by p² in the factor for the sum.
  - change: You want only the divisors that are square numbers.
    then: Each prime can be used 0, 2, 4 times and so on. So the number of choices is half of the power, rounded down, plus 1.
  - change: The number is given directly, up to 1,000,000,000,000.
    then: Split it into primes first, by testing all numbers up to its square root.
practice:
  name: Divisor Analysis
  url: https://cses.fi/problemset/task/2182
bug:
  hints:
    - In the samples, the number of divisors never becomes large.
    - The number of divisors is used as an exponent. After how many steps do the powers of a number repeat?
  broken: 'turns = (turns * (power + 1)) % MOD'
  fixed: 'turns = (turns * (power + 1)) % (MOD - 1)'
  why: Powers repeat after 1,000,002 steps, and not after 1,000,003. So an exponent has to be reduced by one less than the prime.
---
A palace gets a new ballroom. There are so many square tiles for its floor that nobody can write the number down. But the builder knows its prime factors.

The floor will be a rectangle that uses all tiles, with no gaps and none left over. So the number of tiles in one row must be a divisor of the number of all tiles.

The builder wants to know three things about these divisors, how many there are, what you get if you add them all, and what you get if you multiply them all.

## Input

The first line has `m`, the number of different primes. Each of the next `m` lines has two numbers `p` and `e`. It means that the prime `p` appears exactly `e` times in the number of tiles.

## Output

Print the number, the sum and the product of all divisors on one line. They can be huge, so print the remainder of each one after dividing by `1,000,003`, which is a prime.

## Limits

- `1 ≤ m ≤ 70,000`
- `2 ≤ p ≤ 1,000,000`, all `p` are primes, and no prime appears on two lines
- `1 ≤ e ≤ 1,000,000`
