---
title: How many greens?
level: medium
topic: number-theory
added: 2026-12-30T14:30:00+06:00
summary: Mix some cups of blue with some cups of yellow. How many different shades of green can come out?
time: 2
memory: 256
samples: 2
notes:
  - With 1 cup of each, there is one green. With up to 2 cups, the mixes 1 to 1, 1 to 2 and 2 to 1 are different, and 2 to 2 is the same as 1 to 1. With up to 3 cups, there are 7.
  - Of the 100 mixes with up to 10 cups of each colour, only 63 give different greens.
hints:
  - Two mixes give the same green if one is just more of the other, such as 2 to 3 and 4 to 6. Which mix would you use as the name of each green?
  - Count only the mixes that cannot be made smaller, so those where both numbers have no common divisor above 1. For a fixed larger number, how many smaller numbers fit?
  - Start with all numbers up to n, each with the value of itself. For each prime p, take away one part in p from all multiples of p. What is left at a number is the count that you need for it.
quiz:
  options: [backtracking, geometry, segment-trees]
  tell: >-
    Two amounts give the same shade if they have the same shortest form, so you count pairs without a common divisor. That is a sieve over primes.
thinking:
  limits: >-
    There are up to 1,000,000 cups and 100,000 questions. So work out the answers for all numbers once, and then only look them up.
  slow: >-
    Go through all pairs and find the common divisor of each. With 1,000,000 cups of each colour, there are a trillion pairs.
  pattern: >-
    Each green has exactly one shortest mix. And the shortest mixes can be counted by their larger number. This count is known as Euler's function.
  build: >-
    Make a list where place i has the value i. Walk through it from 2 upwards. If place p still has the value p, then p is a prime. In this case, go through all multiples of p and take away one part in p of their value. At the end, place i has the number of values from 1 to i without a common divisor with i. Add them up from the start. For a question with n cups, the answer is twice this sum minus 1.
  corners: >-
    The mix 1 to 1 has no mirror mix, so it must not count twice. That is where the minus 1 comes from. The answer for 1,000,000 cups is about 600,000,000,000, which does not fit into 32 bits.
complexity:
  time: O(N log log N + q)
  space: O(N)
  why: N is the largest possible number of cups. Each prime visits its multiples, which takes about N log log N steps in total, and each of the q questions is one look.
method:
  name: Sieve for Euler's function
  spot:
    - Count pairs without a common divisor
    - Fractions or ratios in shortest form
    - Many questions up to one limit
  steps:
    - Give each number its own value.
    - Find the next number that was never changed, which is a prime.
    - Take away one part in p from all its multiples.
    - Add the results up and answer from the table.
  why: >-
    Of the numbers from 1 to i, one in p can be divided by p, if p divides i. Take these away, and one part in p less is left. For a second prime of i, the numbers that it divides are spread evenly over the ones that are left, so again exactly one part in the second prime disappears. After all primes of i, only the numbers without a common divisor are left. A place p with an unchanged value has no smaller prime divisor, so it is a prime, and that is why the walk finds all primes by itself.
ways:
  - name: Common divisor of each pair
    time: O(n² log n)
    note: Fine up to about 1,000 cups.
  - name: Take away the larger multiples
    time: O(N log N)
    note: Count all pairs and subtract those with divisor 2, 3 and so on, from large to small. This also works for one n without a table.
  - name: Sieve for Euler's function
    time: O(N log log N + q)
    note: The shortest way for many questions.
tips:
  - Divide before you multiply. Take away the value divided by p, and it always stays a whole number.
  - Do not begin with the square of p as in a sieve for primes. Here, each multiple needs its change, also 2 × p.
  - Check the first values by hand. They are 1, 1, 2, 2, 4, 2, 6, 4, 6 and 4.
twists:
  - change: You mix three colours.
    then: Count the triples without a common divisor. Use the Möbius function or take away the multiples from large to small.
  - change: There may be at most n cups of blue and at most m cups of yellow.
    then: The table for one number is not enough. Add up the Möbius function times the rounded quotients of both numbers.
  - change: You want all greens in order, from the bluest to the most yellow one.
    then: Walk through them as a Farey sequence. Each next ratio follows from the two before it.
practice:
  name: Send a Table (UVa 10820)
  url: https://onlinejudge.org/external/108/10820.pdf
bug:
  hints:
    - The samples have few cups, so all numbers are small.
    - How large can the total get, and what does the list for the totals hold?
  broken: const totals = new Int32Array(most + 1)
  fixed: const totals = new Float64Array(most + 1)
  why: The broken line stores the totals in 32 bits. This is enough for small numbers of cups, but from about 84,000 cups on, the totals are above 2,147,483,647 and turn into wrong numbers. A list of normal numbers is exact far beyond that.
---
You mix blue and yellow paint to get green. You take a whole number of cups of each colour, at least one cup of blue and at least one cup of yellow.

The shade only depends on the ratio. So 1 cup of blue with 2 cups of yellow gives the same green as 2 cups of blue with 4 cups of yellow. But 2 cups of blue with 1 cup of yellow gives another one.

If you have `n` cups of blue and `n` cups of yellow, and you do not need to use all of them, how many different greens can you mix? Answer this for several values of `n`.

## Input

The first line has `q`, the number of questions. Each of the next `q` lines has one number `n`.

## Output

Print one line for each question, with the number of different greens.

## Limits

- `1 ≤ q ≤ 100,000`
- `1 ≤ n ≤ 1,000,000`
