---
title: Climbs in both diaries
level: hard
topic: dynamic-programming
added: 2027-01-01T13:24:00+06:00
summary: Two hikers wrote down heights in order. Find the longest rising row of heights that is in both diaries.
time: 3
memory: 256
samples: 2
notes:
  - The heights 2, 5 and 9 rise, and they are in both diaries in this order. The height 7 comes before 5 in one diary and after it in the other one.
  - Every common height makes a row of length 1. But 8 and 3 do not rise, and 3 never comes before 8.
hints:
  - You know how to find the longest common row, and you know how to find the longest rising row. What should a table remember if both are asked at once?
  - Remember for each place j of the second diary how long the best row is that ends exactly there. Go through the first diary height by height. What changes in the table when a new height arrives?
  - Only the places with the same height can change. Such a place continues the best row that ends before it with a smaller height. So while you walk over the second diary, carry this best row along.
quiz:
  options: [two-pointers, hashing, segment-trees]
  tell: >-
    Two rows are compared, things may be left out, and the best row grows step by step from shorter ones. That is a table over places.
thinking:
  limits: >-
    Both diaries have up to 2,000 heights. So there are 4,000,000 pairs of places, and each of them may need only a few steps. Looking for the best row before each pair again would make 8,000,000,000 steps.
  slow: >-
    Try every rising row of the first diary, and check if it is in the second one as well.
  pattern: >-
    A row that ends with the height h at place j continues a row that ends with a smaller height somewhere before j. While h stays the same, this best row can be carried along during one walk over the second diary.
  build: >-
    Let length[j] be the longest row so far that ends at place j of the second diary. For each height h of the first diary, start with best = 0 and walk over the second diary. If the height there is h, then length[j] becomes best + 1. If it is smaller than h, then best becomes the larger one of best and length[j]. At the end, take the largest entry.
  corners: >-
    The same height twice is not rising. If the diaries share no height, the answer is 0. Use the old value of length[j] for the comparison, not a value that was just changed by the same height h.
complexity:
  time: O(n × m)
  space: O(m)
  why: For each height of the first diary, there is one walk over the second one, and each place takes one or two comparisons.
method:
  name: Table for the end, best start carried along
  spot:
    - Two rows, and things may be left out
    - There is an extra rule between neighbours in the result
    - A third loop would be too slow
  steps:
    - Fix where the row ends in the second list.
    - Go through the first list, one item after another.
    - Carry the best row that could be continued.
    - Use it at each equal item.
  why: >-
    After the first i heights of the first diary, length[j] is the longest common rising row that uses only these heights and ends at place j. Now height h is added. A row that uses h as its last item ends at a place j with the same height. The row before it must end at an earlier place with a smaller height, and it must use only the first i heights of the first diary. All these values are in the table, and best holds the largest of them when the walk arrives at j. So length[j] gets the right value. It can never get worse than before, because best never falls when more heights are known. Values that were changed in this walk belong to the height h itself. They are not smaller than h, so they are never used in the same walk.
ways:
  - name: All rising rows
    time: O(2^n × m)
    note: Only for very short diaries.
  - name: Three loops
    time: O(n × m²)
    note: For each equal pair, look at all earlier places again. Easy to see that it is right.
  - name: Best carried along
    time: O(n × m)
    note: The third loop disappears, because its result grows during the walk.
  - name: Sort by height
    time: O(p × log² n)
    note: If there are only p pairs of equal heights, sort them by height, and look for the best smaller pair with a tree. Good if p is small.
tips:
  - If an inner loop looks for the best of everything before, try to carry this best value along.
  - When two known problems are mixed, ask which parts of both tables are really needed.
  - To print the row itself, save for each place j from which place its best row came.
twists:
  - change: The same height may follow itself.
    then: Now an equal height can be continued too. Update best before the entry is changed, with "smaller or equal" in place of "smaller".
  - change: The row must be a connected piece in both diaries.
    then: Keep only the pair of the two places right before. If they are equal and smaller, add 1, and otherwise start again with 1.
  - change: The sum of the heights should be as large as possible, not the length.
    then: Add the height in place of 1. The rest stays the same.
practice:
  name: LCIS
  url: https://codeforces.com/problemset/problem/10/D
bug:
  hints:
    - In the samples, no height appears twice in a diary.
    - Both diaries are 5 and 5. How long is the longest row that really rises?
  broken: 'if (second[j] <= height) best = Math.max(best, before)'
  fixed: 'if (second[j] < height) best = Math.max(best, before)'
  why: The row has to go up with every step. The broken line lets a height follow the same height.
---
Two hikers walked in the same mountains for many weeks. Each of them wrote down the height of every hut they came to, in the order of their walk.

Now they compare their diaries. They look for a row of heights that is in both of them in the same order. There can be other heights in between. And the row has to go up all the time, so each height must be larger than the one before.

How long is the longest such row?

## Input

The first line has `n` and `m`. The second line has the `n` heights in the first diary. The third line has the `m` heights in the second diary.

## Output

Print the length of the longest rising row that is in both diaries. If they have no height in common, print `0`.

## Limits

- `1 ≤ n, m ≤ 2,000`
- each height is from `1` to `1,000,000,000`
