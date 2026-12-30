---
title: Hats and scarves
level: hard
topic: number-theory
added: 2026-12-31T05:20:00+06:00
summary: A gift is one hat and one scarf. For every possible total price, count the gifts that cost exactly this much.
time: 2
memory: 512
samples: 2
notes:
  - The total 3 comes from 2 + 1 with either of the two scarves for 1. The largest total is 5 + 2 = 7.
  - The hat and both scarves cost 3 each, so both gifts cost 6.
hints:
  - Count how many hats there are for each price, and do the same for the scarves. How do you get the number of gifts for a total from these two rows?
  - For the total s, add up the hats for p times the scarves for s - p, for all p. You know this from school. When you multiply two long expressions with powers of x, the same thing happens.
  - So you need a fast way to multiply two polynomials. Compute their values at many points, multiply the values, and go back. With the right points, the turns of a circle, both ways take only about n log n steps (fast Fourier transform).
quiz:
  options: [two-pointers, dynamic-programming, hashing]
  tell: >-
    You need all sums of two lists at once, with their counts. This is the same as multiplying two polynomials.
thinking:
  limits: >-
    There are up to 200,000 hats and scarves, so 40,000,000,000 gifts. The two rows of counts have 100,000 entries each, and combining each entry with each other one takes 10,000,000,000 steps. You need a trick for all totals together.
  slow: >-
    Go through all pairs of prices and add the product of their counts to the total. This is fine for up to about 5,000 different prices.
  pattern: >-
    Write the counts of the hats as numbers before powers of x, with the price as the power. If you multiply this with the same thing for the scarves, the powers add up like prices, and the numbers in front are exactly the counts of the gifts.
  build: >-
    Choose a size that is a power of two and larger than the largest total. Put the hats into the real parts and the scarves into the imaginary parts of one row of complex numbers. Transform it, square each value, and transform again. The second transform gives the result in reverse order and size times too large. The imaginary part of a square is twice the product of both parts, so halve it. Round to whole numbers at the end.
  corners: >-
    The size must have room for the total 2 × k, so it must be at least 2 × k + 1. Otherwise, large totals land on top of small ones. Counts can reach 40,000,000,000, which is more than 32 bits, but doubles are still exact enough for rounding. Totals without a gift get a 0.
complexity:
  time: O(n + m + k log k)
  space: O(k)
  why: Each transform has about 18 rounds over 262,144 numbers. Reading and printing take one walk.
method:
  name: Multiply polynomials with the Fourier transform
  spot:
    - All sums of two lists with their counts
    - Values are small enough for a table
    - Each pair alone would be too much
  steps:
    - Turn both lists into rows of counts.
    - Transform the rows into values on a circle.
    - Multiply the values point by point.
    - Transform back and round.
  why: >-
    A polynomial with fewer than N terms is fixed by its values at N different points. If you know the values of two polynomials at a point, the value of their product is just the product. So multiplying is easy with values, and only the change between terms and values must be fast. For the N points on a circle with equal angles, split the terms into those with even and odd powers. Both halves are polynomials in x², and the squares of the N points are only N / 2 different points. So one task of size N becomes two of half the size, which gives N log N steps. Because of the same symmetry, the way back is the same procedure with the points in reverse order.
ways:
  - name: All pairs of prices
    time: O(k²)
    note: Two loops over the rows of counts. Good for testing.
  - name: Split in halves with three products (Karatsuba)
    time: O(k^1.585)
    note: No complex numbers. Python does this when it multiplies very long whole numbers, so you can pack the counts into two of them.
  - name: Fourier transform
    time: O(k log k)
    note: Fast for large k. With remainders by a suitable prime, it also works without rounding.
tips:
  - Whenever you see all sums or all differences of two lists, think of multiplying polynomials. For differences, turn one row around.
  - Compute the points directly with sine and cosine, and not by multiplying one after another. This keeps the errors small.
  - Test your transform with a tiny example, like 1 + x times 1 + x. The result must be 1, 2, 1.
twists:
  - change: Results are wanted modulo 998,244,353.
    then: Use whole numbers with this prime. Powers of 3 take the place of the points on the circle.
  - change: A gift has three things from three lists.
    then: Transform all three rows, multiply the values, and go back once.
  - change: You look for all places where a pattern matches a text with a few errors.
    then: Turn the pattern around, and count the matches for each letter with one product.
practice:
  name: Apples and Bananas
  url: https://cses.fi/problemset/task/2111
bug:
  hints:
    - In the samples, no two hats have the same price.
    - Take two hats for 4 and one scarf for 1. How many gifts cost 5?
  broken: 'for (const price of hats) real[price] = 1'
  fixed: 'for (const price of hats) real[price]++'
  why: The broken line only notes that a price exists. But two hats with the same price are different hats, and each of them makes its own gifts. So the table must count them.
---
A shop sells `n` hats and `m` scarves. Each hat and each scarf has a price from 1 to `k`. A gift is one hat together with one scarf, and it costs as much as both together.

For every total price from 2 to `2 × k`, the shop wants to know how many different gifts cost exactly this much. Two hats with the same price are still different hats, and the same is true for scarves.

## Input

The first line has `k`, `n` and `m`. The second line has the prices of the `n` hats. The third line has the prices of the `m` scarves.

## Output

Print `2 × k - 1` numbers on one line. They are the numbers of gifts for the total prices 2, 3, 4 and so on until `2 × k`.

## Limits

- `1 ≤ k ≤ 100,000`
- `1 ≤ n, m ≤ 200,000`
- each price is from `1` to `k`
