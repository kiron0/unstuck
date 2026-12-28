---
title: Chairlift pairs
level: easy
topic: two-pointers
added: 2026-12-28T21:52:00+06:00
summary: Two people fit into one chair if they are not too heavy together. Count the pairs that can ride.
time: 2
memory: 256
samples: 2
notes:
  - Only 40 and 60, and 40 and 70, stay within 110.
  - Any two of the three weigh exactly 100, and that is still allowed.
hints:
  - The order of the people does not matter. What becomes easier when you sort them by weight?
  - Look at the lightest and the heaviest person. If they fit together, what do you know about the lightest person and everyone in between?
  - If the two ends fit, the lighter one fits with everyone up to the heavier one. Count them all and move the light end. If not, the heavier one fits with nobody who is left, so move the heavy end.
quiz:
  options: [hashing, stacks, greedy]
  tell: >-
    You count pairs by their sum, and the order does not matter. After sorting, one end can only make the sum larger and the other only smaller, so the two ends walk towards each other.
thinking:
  limits: >-
    200,000 people make 20 billion pairs. Sorting is fine, and after that you want a single pass.
  slow: >-
    Test every pair. When a light person fits with someone heavy, you still test everyone who is lighter than that, although the result is clear.
  pattern: >-
    In a sorted list, one test can settle many pairs. If two people fit, every lighter partner fits as well. If they do not fit, every heavier partner fails as well. Starting at both ends, each test settles all open pairs of one person.
  build: >-
    Sort the weights. Put one finger on the lightest and one on the heaviest person. If they fit, the lighter one makes a pair with everyone up to the other finger. Add that number and move the light finger up. If they do not fit, move the heavy finger down.
  corners: >-
    A person cannot ride with themselves, so stop when the two fingers meet. When a pair fits, add the whole distance and not just one. The number of pairs can be far above 4 billion.
complexity:
  time: O(n log n)
  space: O(n)
  why: After sorting, each test moves one of the two fingers by one step.
practice:
  name: Boats to Save People
  url: https://leetcode.com/problems/boats-to-save-people/
bug:
  hints:
    - All weights in the samples have two digits. Try 9 and 10.
    - Print the list after sorting. In which order does JavaScript put numbers when you do not tell it how?
  broken: people.sort()
  fixed: people.sort((one, other) => one - other)
  why: Without a rule for comparing, JavaScript sorts numbers like words, so 10 comes before 9. The list is not in order of weight, and the two fingers skip pairs that fit.
---
A chairlift has chairs for two people. A chair carries at most `w` kilograms.

There are `n` people in the queue. Two of them can share a chair if their weights add up to at most `w`. Count the pairs who could ride together.

## Input

The first line has `n` and `w`. The second line has the weight of each person.

## Output

Print the number of pairs.

## Limits

- `2 ≤ n ≤ 200,000`
- `1 ≤ w ≤ 1,000,000,000`
- Every weight is between `1` and `1,000,000,000`
