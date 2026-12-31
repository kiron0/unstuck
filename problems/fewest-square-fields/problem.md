---
title: Fewest square fields
level: medium
topic: number-theory
added: 2026-12-31T16:21:00+06:00
summary: Split land into square fields with whole sides, and use as few fields as possible. The land can be huge.
time: 3
memory: 256
samples: 2
notes:
  - For 12, take three fields with an area of 4. For 13, take 9 and 4. For 16, one field is enough. For 7, you need 4, 1, 1 and 1.
  - The best way is 25, 1, 1 and 1, or 9, 9, 9 and 1.
hints:
  - Solve the task for all numbers up to 30 by hand. How large does the answer get?
  - It is never more than 4, and this is true for all numbers. So you only have to tell four cases apart. Which of them are easy to check?
  - One field is a test for a square. For two fields, try each first square and test the rest. A theorem by Legendre says when four are needed. Take out the factor 4 as often as you can. If the rest leaves 7 when you divide by 8, the answer is 4. Otherwise, only 3 is left.
quiz:
  options: [dynamic-programming, greedy, binary-search]
  tell: >-
    It looks like paying with coins, but the numbers are far too large for a table. Sums of squares follow old theorems, and with them only a few cases have to be tested.
thinking:
  limits: >-
    The land can have an area of up to 10,000,000,000, so a table over all areas is too large and too slow. But the side of a square is at most 100,000, so for each question you can try all sides once.
  slow: >-
    Fill a table with the fewest fields for each area from 1 to n. For each area, try each square as the last one. This is the coin problem with squares as coins, and it works for areas up to about 100,000.
  pattern: >-
    Lagrange proved that four squares are always enough. This turns the search for a small number into the question which of four cases it is. Two of them can be tested directly, one has a simple rule, and the last one is what is left.
  build: >-
    If n is a square, the answer is 1. Otherwise divide n by 4 as long as this works without a remainder. If the result leaves 7 when divided by 8, the answer is 4. If not, try each side a while a × a is at most half of n, and test if the rest is a square. If this works for some a, the answer is 2, and otherwise it is 3.
  corners: >-
    Taking the largest square first is wrong. For 12 it gives 9, 1, 1 and 1. The factor 4 can be in n many times, so use a loop. Roots of large numbers are rounded, so check the whole number near the root by squaring it again.
complexity:
  time: O(q × √n)
  space: O(1)
  why: The test for two fields tries up to about 70,000 sides for the largest area. The other tests need only a few steps.
method:
  name: At most four squares, tell the cases apart
  spot:
    - A number is written as a sum of squares
    - The fewest parts are asked for
    - The number is too large for a table
  steps:
    - Test for a single square.
    - Take out all factors of 4, and test for 7 modulo 8.
    - Try all first squares for two parts.
    - Everything else needs three.
  why: >-
    Lagrange's theorem says that four squares are always enough, and Legendre's theorem says exactly when three are not. One half of the second one is easy to see. A square leaves 0, 1 or 4 when you divide it by 8, and three of these numbers never add up to 7. So a number that leaves 7 needs four squares. If a sum of three squares can be divided by 4, all three sides are even, so you can divide everything by 4, and this is why the factors of 4 do not matter. The hard half, that all other numbers need at most three squares, was proved by Legendre and Gauss. The tests for one and two squares try everything, so they are right in any case.
ways:
  - name: Table over all areas
    time: O(n × √n)
    note: Needs no theorem. Good for testing.
  - name: Search in waves
    time: O(n)
    note: Subtract one square in each step, and stop at 0. After at most four waves you are done, but the waves are wide.
  - name: Four cases
    time: O(√n)
    note: For one number, even areas of 10,000,000,000,000 are no problem.
  - name: Two squares from the prime factors
    time: O(√n)
    note: Fermat found that two squares are possible exactly if each prime that leaves 3 modulo 4 is in n an even number of times.
tips:
  - Write down small answers and look for a largest one. If the answers never grow, there is usually a theorem behind it.
  - When only a few answers are possible, test the easy ones and get the hard one by exclusion.
  - Remainders modulo 8 tell a lot about squares, because an odd square always leaves 1.
twists:
  - change: You also have to print the sides of the fields.
    then: For three fields, take away one square at a time until the rest is a sum of two squares. You find one quickly, because there are many.
  - change: Each side may be used only once.
    then: The theorems do not help any more. Use a table in which each square is taken at most once. All numbers above 128 are possible.
  - change: The fields are cubes of whole numbers.
    then: Nine cubes are always enough, but there is no simple rule for the cases. Use a table for small numbers.
practice:
  name: Perfect Squares
  url: https://leetcode.com/problems/perfect-squares/
bug:
  hints:
    - In the samples, no area can be divided by 4 more than once when it matters.
    - The area is 112, which is 16 × 7. What is left after the program has taken out the factor 4?
  broken: 'if (rest % 4 === 0) rest /= 4'
  fixed: 'while (rest % 4 === 0) rest /= 4'
  why: The broken line divides by 4 only once. For 112, this leaves 28, and 28 does not leave 7 when divided by 8. So the program misses that four fields are needed.
---
A farm has land with an area of `n` square metres. The farmer wants to split all of it into square fields. The side of each field has to be a whole number of metres, and different fields may have the same size.

Fences are expensive, so there should be as few fields as possible. The land has a very flexible shape, so only the area counts. The areas of the fields must add up to exactly `n`.

There are `q` farms with this wish. How many fields does each of them need?

## Input

The first line has `q`. Each of the next `q` lines has the area `n` of one farm.

## Output

For each farm, print the smallest possible number of fields on its own line.

## Limits

- `1 ≤ q ≤ 100`
- `1 ≤ n ≤ 10,000,000,000`
