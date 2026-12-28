---
title: Shop streak
level: hard
topic: segment-trees
added: 2026-12-28T16:10:00+06:00
summary: A shop keeps correcting its daily results. After each change, find the best streak of days in a row.
time: 2
memory: 256
samples: 2
notes:
  - After the first change the days are 2, -5, -1 and 3, and day 4 alone is best. After the third change, day 1 alone is best with 2.
  - The streak needs at least one day, even when it is a bad one.
hints:
  - Suppose the days never change. Cut them in the middle. Where can the best streak be?
  - It is on the left, on the right, or it crosses the middle. For a crossing streak you need the best ending on the left and the best beginning on the right.
  - Store the sum, the best beginning, the best ending and the best streak for every half, quarter and so on. A change touches only the parts that contain that day.
quiz:
  options: [fenwick-trees, dynamic-programming, prefix-sums]
  tell: >-
    Values change, and each change needs a fresh answer for the whole list. The answer for the whole follows from a few facts about its two halves. A Fenwick tree only adds things up, and that is not enough here.
thinking:
  limits: >-
    50,000 days and 50,000 changes. One pass over all days finds the best streak, but a pass after each change takes 2.5 billion steps. A change should cost about `log n`.
  slow: >-
    Run the one-pass solution after each change. Only one day is different, and still you add up all the other days again.
  pattern: >-
    Ask what two halves must tell each other. The best streak alone is not enough, because it may cross the middle. Add the best beginning, the best ending and the sum, and the four facts of a whole follow from the four facts of its halves.
  build: >-
    Build a tree with the days at the bottom. Each point above combines its two children. When a day changes, update its leaf and walk up to the top, combining again at each step. The best streak at the top is the answer.
  corners: >-
    The best ending of a whole is either the best ending of the right half, or the full right half plus the best ending of the left. Forgetting the second case misses streaks across a cut. All days can be negative, so an empty part must count as minus infinity and not as `0`.
complexity:
  time: O((n + q) log n)
  space: O(n)
  why: A change repairs one point on each level of the tree.
method:
  name: What two halves must tell
  spot:
    - Values change, and you need a fresh answer after each change
    - The answer for a whole comes from its two halves
    - One number for each half is not enough
  steps:
    - Ask what the halves have to know so that you can build the whole. Add facts until every one of them can be computed.
    - 'Write one function that combines two halves. Mind the order: left, then right.'
    - Build the tree from the bottom.
    - After a change, repair the way from the leaf to the top. The answer is at the top.
  why: >-
    The best streak lies in the left half, in the right half, or it crosses the middle. A crossing one is an ending of the left half and a beginning of the right half, and both can be chosen on their own. The same three cases hold for beginnings and endings. So four facts are enough on every level.
ways:
  - name: One pass after each change
    time: O(n × q)
    note: Up to about 10,000 of each.
  - name: Blocks of about `√n` days
    time: O(q × √n)
    note: The same four facts, with simpler code.
  - name: A tree
    time: O((n + q) log n)
    note: About 16 steps for each change.
tips:
  - 'Fill up to a power of two with neutral parts: sum `0`, and minus infinity for the rest.'
  - Test only negative days. If the answer is `0`, an empty streak has slipped in.
  - Try the combine function on three days in both groupings. The results must be equal.
twists:
  - change: The best streak inside a range
    then: Combine the parts of the range from left to right. The function stays the same.
  - change: The longest run of equal days
    then: Keep the first and last value, and the longest run at the start, at the end and overall.
  - change: Nothing changes
    then: 'Then one pass is enough: the best streak that ends today is today, or today plus the one that ended yesterday.'
practice:
  name: Subarray Sum Queries
  url: https://cses.fi/problemset/task/1190
bug:
  hints:
    - Try the days `4 4 4 -9` and change the last day to `1`.
    - A streak begins in the first quarter and ends in the second. Does the left half know its best ending?
  broken: tail[at] = tail[right]
  fixed: tail[at] = Math.max(tail[right], sum[right] + tail[left])
  why: The best ending of a part may begin in its left half and run through the whole right half. The broken line only looks at endings that begin in the right half.
---
A shop notes its result for each of `n` days, a profit or a loss. The accountant finds mistakes and corrects one day at a time. Every correction stays.

After each correction, the owner asks for the best streak: one or more days in a row with the highest total.

## Input

The first line has `n` and `q`. The second line has the result of each day. Each of the next `q` lines has `d` and `v`: the result of day `d` becomes `v`.

## Output

Print one line after each correction, the total of the best streak.

## Limits

- `1 ≤ n ≤ 50,000`
- `1 ≤ q ≤ 50,000`
- Every result is between `-1,000,000` and `1,000,000`
