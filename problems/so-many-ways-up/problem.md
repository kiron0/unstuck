---
title: So many ways up
level: hard
topic: segment-trees
added: 2026-12-31T01:30:00+06:00
summary: Pick as many peaks as you can so that each one is higher than the last one. In how many ways is it possible?
time: 2
memory: 256
samples: 2
notes:
  - The longest choices have three peaks. They are 1, 3, 4 and 1, 2, 4.
  - No peak is higher than an earlier one, so each choice has one peak, and there are three of them.
hints:
  - For each peak, ask how many peaks the longest choice has that ends exactly there. How do you get this from earlier peaks?
  - Store two numbers for each peak, the length of the longest choice that ends there and how many such choices there are. If several earlier peaks give the same length, what do you do with their counts?
  - Add them. So for each peak, you need the best length among all lower peaks so far and the sum of the counts for this length. A tree over the heights can join such pairs quickly.
quiz:
  options: [two-pointers, stacks, greedy]
  tell: >-
    Each peak needs the best result of all lower peaks before it. This is a question about a range of heights, and the table changes after each peak.
thinking:
  limits: >-
    There are up to 100,000 peaks. If you look at all earlier ones for each peak, this takes 5,000,000,000 steps. The number of ways can be huge, so only its remainder is asked for.
  slow: >-
    For each peak, go over all earlier ones that are lower, and keep the best length with its count. This is right, and it is fine for about 5,000 peaks.
  pattern: >-
    Two partial results can be joined into one. The longer one wins, and if both are equally long, the counts are added. This is all that a segment tree needs.
  build: >-
    Sort the different heights and give each one a rank. The tree has one place for each rank with a length and a count. For each peak, join all places with a smaller rank. If the length is 0, no lower peak came before, and the count is 1. The new pair has one more in length and the same count. Join it with the pair that is stored at its own rank, and update the places above. At the end, the top of the tree holds the answer.
  corners: >-
    Equal heights do not count as higher, so use only smaller ranks. Two peaks with the same height are different choices, so their counts add up. A count can be 0 after taking the remainder, so test the length and not the count to see whether there is something.
complexity:
  time: O(n log n)
  space: O(n)
  why: Each peak needs one question and one change in the tree, and both take about log n steps.
method:
  name: Pairs of length and count in a tree
  spot:
    - The best value and how often it is reached
    - Earlier items with a smaller value matter
    - The slow way looks at all earlier items
  steps:
    - Define how two pairs are joined.
    - Turn the values into ranks.
    - Ask for all smaller ranks.
    - Store the new pair at its rank.
  why: >-
    A longest choice that ends at some peak consists of a longest choice that ends at an earlier and lower peak, and this peak. If the front part were not the longest possible, you could make the whole choice longer. So all best choices for this peak come from the lower peaks with the largest length, each choice exactly once. Therefore the sum of their counts is right. Joining pairs in any grouping gives the same result, because it always takes the largest length and adds everything that reaches it. So the tree gives the same answer as looking at all earlier peaks.
ways:
  - name: Look at all earlier peaks
    time: O(n²)
    note: Two short loops. Good for testing.
  - name: Groups by length with running sums
    time: O(n log n)
    note: In each group, heights fall and counts add up, so two searches by halving are enough. Fast, but harder to get right.
  - name: Tree with pairs
    time: O(n log n)
    note: Only the rule for joining is special. The rest is a normal segment tree.
tips:
  - When a task asks for the best value and the number of ways, carry both numbers together from the start.
  - Test the rule for joining alone. It must not matter how you group the parts.
  - A Fenwick tree works here too, because only beginnings are asked for and pairs only get better.
twists:
  - change: Equal heights are allowed next to each other in the choice.
    then: Ask for all ranks up to and including the own one.
  - change: Two choices count as the same if their heights are the same.
    then: Replace the pair at a rank and do not add to it, because every old choice can be made with the new peak too.
  - change: You want to know which peaks are in every longest choice.
    then: Compute the pairs from the right side as well. A peak is in all of them if the product of both counts equals the total.
practice:
  name: Number of Longest Increasing Subsequence
  url: https://leetcode.com/problems/number-of-longest-increasing-subsequence/
bug:
  hints:
    - In the samples, all peaks have different heights.
    - Take two peaks of height 5. Can both be in one choice?
  broken: 'for (let right = size + rank + 1; left < right; left >>= 1, right >>= 1) {'
  fixed: 'for (let right = size + rank; left < right; left >>= 1, right >>= 1) {'
  why: The broken line also looks at the place of the peak's own height. So a peak can follow another one that is equally high. But each peak has to be higher than the last one.
---
On a long walk, you pass `n` mountain peaks, one after another. You want to climb some of them. You take them in the order of the walk, and each peak that you climb must be higher than the last one that you climbed.

You want to climb as many peaks as possible. How many is this, and in how many ways can you choose the peaks? Two ways are different if at least one peak is in only one of them, even if the heights are the same.

## Input

The first line has `n`. The second line has the heights of the peaks in the order of the walk.

## Output

Print the largest number of peaks and the number of ways to choose so many. The number of ways can be very large, so print its remainder after dividing by `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 100,000`
- each height is from `1` to `1,000,000,000`
