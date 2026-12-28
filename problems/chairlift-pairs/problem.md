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
method:
  name: Two ends that settle many pairs
  spot:
    - You count or find pairs by their sum
    - You may sort, because positions do not matter
    - A larger partner can only make the sum larger
  steps:
    - Sort the values.
    - Put one finger on the smallest and one on the largest value.
    - If the pair fits, the small one fits with everyone in between. Count them all at once and move the small end.
    - If it does not fit, the large one fits with nobody who is left. Move the large end.
  why: >-
    Each step removes one person, and every open pair with this person is settled correctly at that moment. All other pairs stay between the two fingers. When the fingers meet, no pair is left open.
ways:
  - name: Test every pair
    time: O(n²)
    note: Up to about 10,000 people in the time limit.
  - name: Sort, then a binary search for each person
    time: O(n log n)
    note: Also fast enough. Take care that nobody pairs with themselves.
  - name: Sort, then two ends
    time: O(n log n)
    note: The simplest loop. After sorting, it is one pass.
tips:
  - In JavaScript, always give `sort` a rule for numbers. In C++ and Python the default is fine.
  - Say in one sentence what a move of each finger means. If you cannot, the finger may skip pairs.
  - Try inputs where every pair fits, and where none does. The first must give `n × (n - 1) / 2`.
twists:
  - change: Fewest chairs for everybody
    then: Send the heaviest person with the lightest if they fit, and alone if not. Move the heavy end each time.
  - change: Pairs with exactly the sum `w`
    then: Move both ends after a hit, and count groups of equal weights together.
  - change: Sums between two limits
    then: Count the pairs up to the upper limit and subtract those below the lower one.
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
