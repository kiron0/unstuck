---
title: Two shelves of jars
level: hard
topic: binary-search
added: 2026-12-29T21:17:00+06:00
summary: Jars stand on two shelves, sorted by weight. Which one is the k-th lightest of a part of each shelf?
time: 3
memory: 256
samples: 2
notes:
  - The jars are 2, 5 and 9 from the first shelf and 4 and 6 from the second one. In order, they are 2, 4, 5, 6, 9. The third one weighs 5.
  - Two jars weigh 3, and both count. So the second lightest jar weighs 3 as well.
hints:
  - You could merge both parts and stop at the k-th jar. How many steps does this take for a large k, and for many questions?
  - Among the k lightest jars, some come from the first shelf, and all others come from the second one. If you knew how many come from the first shelf, how would you find the answer?
  - Guess this number and call it x. If the next jar on the first shelf is lighter than the last jar that you take from the second one, x is too small. So you can search for x in halves.
quiz:
  options: [graphs, stacks, games]
  tell: >-
    Both lists are sorted already, and only one place in the joined order is wanted. One comparison can rule out half of the possibilities.
thinking:
  limits: >-
    There are 100,000 jars on each shelf and 100,000 questions. If you merge both parts for each question, this makes 20 billion steps.
  slow: >-
    Walk along both parts at the same time, always take the lighter jar, and stop after k jars.
  pattern: >-
    The k lightest jars are a beginning of the first part and a beginning of the second part. The two lengths add up to k, so there is only one unknown number. A comparison at the border tells you in which direction it must change.
  build: >-
    Let x be the number of jars from the first part. It is at least k minus the size of the second part, and at least 0. It is at most k, and at most the size of the first part. While these two borders are different, take the middle for x. Compare the first jar that you leave on shelf 1 with the last jar that you take from shelf 2. If the one that you leave is lighter, x must grow. Otherwise, x is large enough. In the end, the answer is the heavier one of the two last jars that you take.
  corners: >-
    One of the parts can give no jar at all, and then only the other last jar counts. If k is larger than the second part, some jars must come from the first one, so the lower border is not 0. Jars with equal weights do no harm, because it does not matter which one you take.
complexity:
  time: O(n + q log n)
  space: O(n)
  why: Each question halves the possible values of x in each step, so it needs at most 17 steps.
method:
  name: Search for the cut
  spot:
    - Two sorted lists, and one place in their joined order
    - The middle value of two sorted lists
    - Merging is right, but too slow
  steps:
    - Describe the answer as a cut through both lists.
    - Find the smallest and the largest possible cut in one list.
    - Compare across the cut, and halve the range.
    - Read the answer from the items next to the cut.
  why: >-
    Suppose you take x jars from shelf 1 and k - x from shelf 2. If a jar that you leave on shelf 1 is lighter than one that you take from shelf 2, you should swap them, so the right x is larger. If not, no larger x is needed. For a larger x, the jar that you leave on shelf 1 only gets heavier, and the last one from shelf 2 only gets lighter. So the test says "too small" up to a certain x, and never again after that. That is exactly what a search in halves needs.
ways:
  - name: Join both parts and sort
    time: O(q × n log n)
    note: Good for checking.
  - name: Walk along both parts
    time: O(q × k)
    note: Needs no extra memory. Fine for a small k.
  - name: Throw away k / 2 jars at a time
    time: O(q log n)
    note: Compare the jars at place k / 2 of both parts. The lighter side can be thrown away up to there.
  - name: Search for the cut
    time: O(q log n)
    note: One loop, and no parts to cut off.
tips:
  - Write down what x means before you write the loop. Most mistakes come from mixing a number of jars with a place.
  - The middle of the loop is always smaller than the upper border. So the next jar on shelf 1 exists, and you take at least one jar from shelf 2.
  - Test a question with all jars, and one with only the lightest jar.
twists:
  - change: The shelves are sorted, but you want the middle value of all jars.
    then: This is k = half of all jars, rounded up. For an even number, you may need the next jar as well.
  - change: There are ten shelves.
    then: Search for the weight, and count the lighter jars on each shelf with another search.
  - change: The parts are not sorted.
    then: You need a tree that counts weights for each beginning of the list.
practice:
  name: Median of Two Sorted Arrays
  url: https://leetcode.com/problems/median-of-two-sorted-arrays/
bug:
  hints:
    - In the samples, k is never larger than the part of the second shelf.
    - You want the fourth lightest jar, but only one jar of the second shelf is allowed. How many jars must come from the first shelf?
  broken: 'let low = 0'
  fixed: 'let low = Math.max(0, k - second)'
  why: The broken line also tries cuts that need more jars from the second shelf than there are in its part. Then you compare with jars that do not belong to the question.
---
In a pantry, there are two shelves. The first one has `n` jars, and the second one has `m`. On each shelf, the jars are sorted by weight, with the lightest one on the left.

You get `q` questions. For each one, look only at the jars `a` to `b` of the first shelf and the jars `c` to `d` of the second shelf. If you put all of these into one row, sorted by weight, how heavy is the jar at place `k`?

## Input

The first line has `n`, `m` and `q`. The second line has the weights on the first shelf, and the third line has those on the second shelf. Each of the next `q` lines has `a`, `b`, `c`, `d` and `k`.

## Output

For each question, print the weight on its own line.

## Limits

- `1 ≤ n, m, q ≤ 100,000`
- each weight is a number from `1` to `1,000,000,000`
- `1 ≤ a ≤ b ≤ n` and `1 ≤ c ≤ d ≤ m`
- `k` is at least `1` and at most the number of jars in the question
