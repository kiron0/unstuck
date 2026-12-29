---
title: Dials and lamps
level: medium
topic: fast-powers
added: 2026-12-29T06:19:00+06:00
summary: Each position of a machine with many dials lights one lamp. Count all wirings, with a power as the exponent.
time: 2
memory: 256
samples: 2
notes:
  - Two dials with three settings have 9 positions. For each one, there are 2 lamps to choose from, and that makes 2^9 = 512. In the second machine, 3 lamps for 4 positions make 81. With only one lamp, there is only one way.
  - One dial with 5 settings has 5 positions, and 10^5 is 100000.
hints:
  - How many positions are there in total? And how many ways are there to choose a lamp for each of them?
  - There are b^c positions and a^(b^c) ways. A fast power needs the exponent, but b^c has billions of digits. So you want to make the exponent smaller. Does it have a cycle?
  - The modulus p is a prime number, so a^(p - 1) has the remainder 1. That means that the exponent repeats after p - 1, not after p. So compute b^c modulo p - 1 first, and use this as the exponent.
quiz:
  options: [bits, binary-search, prefix-sums]
  tell: >-
    A number is multiplied by itself extremely often, and only the remainder is wanted. Squaring makes such a power short, and the exponent can be made smaller too.
thinking:
  limits: >-
    `b^c` can have nine billion digits, so you cannot even store the exponent. And with 100,000 machines, each one needs an answer in about a hundred steps.
  slow: >-
    Compute all positions and multiply by `a` once for each. Even a single dial can have a billion settings.
  pattern: >-
    The remainders of a, a², a³ and so on must repeat at some point, since there are only p of them. For a prime number p, Fermat's little theorem says that they repeat after p - 1 steps. So only the remainder of the exponent modulo p - 1 matters. That is a power again, but one that you can compute.
  build: >-
    Write one function that computes a power with a given modulus by squaring. Call it with `b`, `c` and the modulus 1,000,000,006. Then call it again with `a`, this result and the modulus 1,000,000,007.
  corners: >-
    The two moduli are different, and mixing them up is the most common mistake. In C++, a product needs 64 bits. In TypeScript, a product can be larger than 2^53, so split one factor into two parts, or use BigInt. If `a` were a multiple of the prime number, the rule would not hold, but here `a` is always smaller.
complexity:
  time: O(log c + log p) for each machine
  space: O(1)
  why: Each power takes about 30 squarings and at most as many products.
method:
  name: Make the exponent smaller
  spot:
    - A power has an exponent that is far too large
    - The modulus is a prime number
    - The exponent is a power, a product or a factorial itself
  steps:
    - Check that the base cannot be divided by the prime number p.
    - Compute the exponent modulo p - 1.
    - Compute the power modulo p with this smaller exponent.
  why: >-
    Write the exponent as `k × (p - 1) + r`. Then the power is `a^(p - 1)` multiplied k times, and after that `a^r`. By Fermat's little theorem, each of the first factors has the remainder 1, as long as p does not divide a. So only `a^r` is left, and r is the exponent modulo p - 1.
ways:
  - name: Multiply once for each position
    time: O(b^c)
    note: Only for a few million positions.
  - name: Take the power with b, c times in a row
    time: O(c × log b)
    note: Since a^(b × b) is (a^b)^b, no trick with the exponent is needed. Good for small c.
  - name: Exponent modulo p - 1
    time: O(log c + log p)
    note: Needs a prime modulus. For other numbers, Euler's theorem gives a similar rule.
tips:
  - Give the power function the modulus as a parameter. Then you cannot forget that there are two.
  - Compare with the method that takes the power c times. It is slow, but it needs no theorem.
  - Remember that a^(b^c) and (a^b)^c are different. The second one is only a^(b × c).
twists:
  - change: One more floor, a^(b^(c^d))
    then: Now b^(c^d) is needed modulo p - 1, which is not a prime number. Use Euler's theorem in its general form there.
  - change: The numbers can also be zero
    then: Decide first what 0^0 means, and treat a = 0 on its own. The answer is then 0, unless the exponent is really zero.
  - change: Two wirings are the same if they differ only by a turn of one dial
    then: Count the wirings that stay the same for each turn, and take the average (Burnside's lemma).
practice:
  name: Exponentiation II
  url: https://cses.fi/problemset/task/1712
bug:
  hints:
    - In the samples, the number of positions is much smaller than the modulus.
    - After how many steps do the powers of a repeat?
  broken: 'const positions = power(b, c, 1000000007)'
  fixed: 'const positions = power(b, c, 1000000006)'
  why: The powers of a repeat after p - 1 steps, not after p. With the wrong modulus, the exponent is still small, but it belongs to a different power.
---
An old machine has `c` dials, and each dial has `b` settings. A position of the machine says how all of its dials are set.

For each position, exactly one of `a` lamps should light up. Different positions may use the same lamp, and some lamps may never be used. A wiring says which lamp belongs to each position.

You get the numbers of `n` machines. For each one, count the different wirings.

## Input

The first line has `n`. Each of the next `n` lines has `a`, `b` and `c` for one machine.

## Output

Print one line for each machine, the number of wirings modulo `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 100,000`
- `1 ≤ a, b, c ≤ 1,000,000,000`
