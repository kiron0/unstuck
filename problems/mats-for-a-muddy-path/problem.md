---
title: Mats for a muddy path
level: hard
topic: dynamic-programming
added: 2026-12-30T20:30:00+06:00
summary: Some steps of a path are muddy. You have k mats of the same length. How many muddy steps can you cover?
time: 2
memory: 256
samples: 2
notes:
  - One mat covers the steps 1 to 3 with two muddy ones, and the other one covers the steps 6 to 8 with three. One muddy step is left.
  - The mat covers the two muddy steps that lie side by side. The first step stays muddy.
hints:
  - With a table over steps and used mats, the task is not hard. Each step is either not covered, or it is the last one under a mat. How large does this table get?
  - Suppose that there is no limit for the mats, but each one costs some points. Then you do not have to count mats, and one pass is enough. What happens to the number of used mats when the price goes up?
  - Each further mat helps at most as much as the one before. So there is a price at which exactly k mats are a best choice. Search for this price by halving, and add the paid price back at the end.
quiz:
  options: [greedy, two-pointers, prefix-sums]
  tell: >-
    You choose a fixed number of pieces, and each further piece brings less than the last one. Then a price for each piece can replace the counting.
thinking:
  limits: >-
    There are up to 200,000 steps and 200,000 mats. A table with a place for each pair has 40,000,000,000 entries. One pass over the path for about 18 different prices has only 3,600,000.
  slow: >-
    Fill a table row by row, one more mat in each row. This is right and fine for up to about 2,000 steps.
  pattern: >-
    The number of mats is the only thing that makes the table large. If the best result grows slower and slower with each mat, you can let a price decide how many mats are worth it.
  build: >-
    Choose a price c for each mat. Go along the path and keep the best score so far, together with the smallest number of mats that reaches it. The score for a step is either the score of the step before, or the score before a mat that ends here, plus its muddy steps, minus c. A higher price leads to fewer mats. Search for the smallest price where at most k mats are used. The answer is the score plus c times k.
  corners: >-
    At the right price, several numbers of mats can be equally good. Then the pass may use fewer than k mats, but the answer still adds c for all k mats. If the price is 0, you have more mats than you need. Near the start of the path, a mat may stick out, so it begins at the first step.
complexity:
  time: O(n log l)
  space: O(n)
  why: No mat can cover more than l muddy steps, so the price lies between 0 and l. Halving tries about log l prices, and each one needs one pass.
method:
  name: A price instead of a count (Aliens trick)
  spot:
    - Exactly or at most k pieces are allowed
    - Without this limit, the task is easy
    - Each further piece brings at most as much as the one before
  steps:
    - Give each piece a price and drop the limit.
    - Find the best score and the smallest number of pieces for it.
    - Search for the smallest price with at most k pieces.
    - Add the price for k pieces back.
  why: >-
    Let g(j) be the most muddy steps that j mats can cover. Take a best choice with j - 1 mats and one with j + 1 mats. Sorted by their starts, there is a place where the front of the one and the back of the other can be exchanged, so that both have j mats and nothing is lost. So g(j - 1) + g(j + 1) is at most 2 × g(j), and the gains get smaller. With the price c, the pass finds the largest g(j) - c × j. At the smallest price where at most k mats are used, k itself is one of the best numbers, because one step less in the price already gives more than k. So the score is g(k) - c × k, and adding c × k gives g(k).
ways:
  - name: Table with steps and mats
    time: O(n × k)
    note: Simple and right for all tasks of this kind. Good for testing.
  - name: Take the best mat again and again
    time: O(n × k)
    note: Wrong in general. An early good mat can stand in the way of two others.
  - name: Price for each mat
    time: O(n log l)
    note: Very fast, but you must be sure that the gains get smaller.
tips:
  - Print g(0), g(1), g(2) and so on with the slow table for some random paths. If the gains never grow, this way is worth a try.
  - Decide once how to break ties, and use the same rule in the whole pass. Always the fewest pieces is a good rule.
  - All gains are whole numbers here, so whole prices are enough. No decimals are needed.
twists:
  - change: You must use exactly k mats, and dry steps under a mat cost a point.
    then: Prices can be negative now. The rest stays the same if the gains still get smaller.
  - change: The mats have two different lengths with their own limits.
    then: Use two prices and search for one inside of the other. This is slower and needs more care.
  - change: Print where the mats lie.
    then: Ties are difficult here. Go back through the pass, and add mats of equal value until k are used.
practice:
  name: New Year and Handle Change
  url: https://codeforces.com/problemset/problem/1279/F
bug:
  hints:
    - In the samples, the pass uses exactly k mats at the right price.
    - All steps are muddy, and there is room for many mats. Every mat brings the same gain. How many mats does the pass use at the price of this gain?
  broken: 'return best.score + price * best.mats'
  fixed: 'return best.score + price * k'
  why: When several numbers of mats are equally good, the pass takes the smallest one. The score is the same for all of them, but it belongs to k mats as well. Adding the price only for the used mats gives the result for fewer mats than you have.
---
After a week of rain, a garden path has `n` steps, and some of them are muddy.

You have `k` mats. Each mat is exactly `l` steps long. You can put a mat anywhere on the path, and mats may also overlap or stick out at the ends of the path. A muddy step is fine if at least one mat lies on it.

What is the largest number of muddy steps that you can cover?

## Input

The first line has `n`, `k` and `l`. The second line has `n` letters, one for each step. A `#` is a muddy step, and a `.` is a dry one.

## Output

Print the largest number of muddy steps that can be covered.

## Limits

- `1 ≤ k, l ≤ n ≤ 200,000`
