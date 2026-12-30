---
title: Two even suitcases
level: medium
topic: bits
added: 2026-12-30T03:20:00+06:00
summary: All your things go into two suitcases. How close can their weights get, and how many weights are possible?
time: 2
memory: 256
samples: 2
notes:
  - Put 3 and 4 into one suitcase and 9 into the other one. The left suitcase can weigh 0, 3, 4, 7, 9, 12, 13 or 16.
  - Put 1 and 4 on one side and 2 and 3 on the other one. All weights from 0 to 10 are possible.
hints:
  - Forget the second suitcase. If you know which weights the left one can have, what do you know about the right one?
  - Start with no things, so only the weight 0 is possible. Now one thing with weight w comes in. Which weights are possible after that?
  - Write the possible weights as a long row of bits. Bit s is 1 if the weight s is possible. A new thing moves the whole row by w places, and both rows together are the new one.
quiz:
  options: [graphs, tries, matching]
  tell: >-
    For each weight, you only store yes or no, and one thing changes all of them in the same way. So many answers can be handled in one step.
thinking:
  limits: >-
    There are up to 2,000 things, and together they weigh up to 1,000,000. A table with one entry for each thing and weight has two billion entries.
  slow: >-
    Keep a list of all possible weights. For each thing, go through all weights and mark the new ones.
  pattern: >-
    Each entry is only yes or no, so one bit is enough. A computer moves and joins at least 32 bits in one step, so the same work gets many times faster.
  build: >-
    Keep one very long number, which starts as 1. This is only bit 0. For each thing, join the number with itself, moved to the left by w places. At the end, the ones are the possible weights, so count them. Then start at half of the total weight, and go down to the next bit that is 1. The difference is the total minus two times this weight.
  corners: >-
    Several things can have the same weight, and each one counts. The left suitcase may stay empty, so 0 is always possible. If the total is odd, the difference cannot be 0. The row looks the same from both ends, because each possible weight s leaves the total minus s for the other suitcase.
complexity:
  time: O(n × S / 32)
  space: O(S / 32)
  why: Here S is the total weight. Each thing moves and joins a row of S bits once, and at least 32 bits are handled together.
method:
  name: Reachable sums as bits
  spot:
    - Which sums can be made from a set of numbers
    - Each number can be used at most once
    - The total is up to about a few million
  steps:
    - Start with a row in which only bit 0 is set.
    - For each number, join the row with its moved copy.
    - Read the answer from the ones in the row.
  why: >-
    After some things, let the row show exactly the weights that can be made from them. The next thing with weight w is either in the left suitcase or not. If it is not, the old weights stay possible. If it is, each old weight grows by w, and this is the row moved by w places. Nothing else can happen, so both together are exactly the new weights. The moved copy is made from the old row, so no thing is used twice.
ways:
  - name: All ways to pack
    time: O(2^n)
    note: Good for checking with up to 20 things.
  - name: A table of yes and no
    time: O(n × S)
    note: The classical way, good for up to about 100 million entries.
  - name: Reachable sums as bits
    time: O(n × S / 32)
    note: Two lines with large numbers, and much faster.
  - name: Join equal weights first
    time: O(S × √S / 32)
    note: If a weight appears three or more times, turn two of them into one of the double weight. Then few things are left.
tips:
  - In Python and with BigInt in TypeScript, a single number can hold millions of bits. In C++, use a bitset.
  - With a normal table, go through the weights from large to small. From small to large, one thing could be used again and again.
  - The row tells you what is possible, but not how. To find the things, keep the rows of all steps, and go backwards.
twists:
  - change: Each thing can be used as often as you like.
    then: Then go through a normal table from small to large, or keep joining with double moves.
  - change: In how many ways can each weight be packed?
    then: One bit is not enough for a count. Use a table of numbers.
  - change: Both suitcases must also hold the same number of things.
    then: Keep one row for each number of things in the left suitcase.
practice:
  name: Money Sums
  url: https://cses.fi/problemset/task/1745
bug:
  hints:
    - In the samples, no two things have the same weight.
    - You have three things of weight 5. Can the left suitcase weigh 10?
  broken: 'for (const thing of new Set(things)) {'
  fixed: 'for (const thing of things) {'
  why: A set drops equal numbers. The broken line packs only one thing of each weight, although all of them must go into a suitcase.
---
You are packing for a long journey. There are `n` things, and all of them must go into one of two suitcases, the left one or the right one. A suitcase may also stay empty.

You carry one suitcase in each hand, so their weights should be as equal as possible.

What is the smallest possible difference between the two weights? And how many different weights can the left suitcase have, if you look at all ways to pack?

## Input

The first line has `n`. The second line has the weights of the `n` things.

## Output

Print the smallest difference and the number of different weights of the left suitcase.

## Limits

- `1 ≤ n ≤ 2,000`
- each thing weighs from `1` to `500`
