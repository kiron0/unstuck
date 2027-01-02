---
title: Planks sawn into equal pieces
level: hard
topic: number-theory
added: 2027-01-02T16:18:00+06:00
summary: Choose planks and saw them into equal pieces, as long as possible. How many piece lengths can come out?
time: 1
memory: 256
samples: 2
notes:
  - The lengths 6, 10 and 15 come from one plank alone. Two planks give 2, 3 or 5, and all three together give 1.
  - One plank gives 2 or 3, and two different ones give 1. The second plank of length 2 brings nothing new.
hints:
  - There are far too many ways to choose planks. But how large can a piece length be? Can you test each length alone?
  - Fix a piece length g. Which planks may you choose at all, if the pieces should have length g?
  - Among all planks that fit, choose every one. Why is this the best try for g? And what must the result be?
quiz:
  options: [hashing, dynamic-programming, binary-search]
  tell: >-
    The longest equal pieces of some planks are their greatest common divisor. Divisors and multiples are the heart of the question.
thinking:
  limits: >-
    With 200,000 planks, the number of choices has about 60,000 digits. But lengths go only up to 200,000, and so do the answers. For all lengths together, there are only about 2,500,000 multiples.
  slow: >-
    Keep a set of all results so far. For each plank, join it with each result and add the new ones.
  pattern: >-
    Turn the question around. Do not go through the choices, but through the possible results, and test each one.
  build: >-
    Note for each length if there is such a plank. For each g from 1 to the largest length, walk through the multiples g, 2g, 3g and so on. Compute the greatest common divisor of all multiples that exist as planks. If it is exactly g, then g is a possible result, so count it.
  corners: >-
    If no plank is a multiple of g, the common divisor stays 0, and g does not count. It is not enough that there are such multiples. For example, the only multiple of 5 could be a plank of length 10. Equal planks change nothing.
complexity:
  time: O(m × log(m))
  space: O(m)
  why: Here m is the largest length. The numbers of multiples add up to about m × ln(m), and the common divisor gets smaller only a few times for each g.
method:
  name: Test each result with all its multiples
  spot:
    - Count different results over all choices
    - The result is a common divisor
    - The numbers themselves are not too large
  steps:
    - Mark which numbers exist.
    - For each g, go through its multiples.
    - Join all that exist.
    - Count g if the result is g.
  why: >-
    Suppose some choice of planks gives the result g. Then each of its planks is a multiple of g. Now add all other planks that are multiples of g. The common divisor can only get smaller by this, but it is still a multiple of g, because g divides everything. So it stays g. This means that if any choice works, then the choice of all multiples works as well, and it is enough to test this one. The other way round, if the test gives g, we have found a choice. The work is small, because g has only m / g multiples. The sum of m / g over all g is about m × ln(m).
ways:
  - name: Set of all results
    time: O(n × number of results)
    note: Good for testing, and fine for few planks.
  - name: All multiples of each result
    time: O(m × log(m))
    note: Does not depend on how the planks are chosen.
tips:
  - If there are too many choices but only a few results, go through the results.
  - Walking through the multiples of all numbers up to m is cheap. It is about m × ln(m) steps.
  - If more items cannot spoil the test, take all of them at once.
twists:
  - change: You want to know how many choices give each length.
    then: Count the choices among all multiples of g, which is 2 to the power of their number minus 1. Then go from large to small and take away the counts of 2g, 3g and so on.
  - change: You must choose exactly two planks.
    then: For each g, count the pairs among the multiples of g, and take away the pairs that belong to larger multiples. Count g if something is left.
  - change: The question is about the least common multiple.
    then: Then go through the divisors of a possible result. But the results can be huge, so this works only if they have a limit.
practice:
  name: Number of Different Subsequences GCDs
  url: https://leetcode.com/problems/number-of-different-subsequences-gcds/
bug:
  hints:
    - In the samples, each divisor of a plank is also a possible result.
    - Take two planks with the lengths 4 and 8. Can you get pieces of length 2, if they should be as long as possible?
  broken: 'if (common > 0) lengths++'
  fixed: 'if (common === piece) lengths++'
  why: The broken line counts each length that divides some plank. But if all these planks could be cut into longer pieces, this length never comes out.
---
You have `n` planks. You choose some of them, one or more. Then you saw all chosen planks into pieces. All pieces must have the same length, this length must be a whole number, and nothing may be left over. You always take the longest pieces that are possible.

For example, for two planks with the lengths 6 and 10, the pieces have length 2. If you choose only the plank of length 6, it stays in one piece of length 6.

Each choice of planks gives one piece length. How many different piece lengths are possible over all choices?

## Input

The first line has `n`. The second line has the `n` lengths of the planks.

## Output

Print the number of different piece lengths.

## Limits

- `1 ≤ n ≤ 200,000`
- each length is from `1` to `200,000`
