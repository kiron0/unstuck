---
title: One long stripe
level: medium
topic: two-pointers
added: 2026-12-29T20:17:00+06:00
summary: You can paint a few tiles of a garden path. How long can a stripe of one colour get?
time: 2
memory: 256
samples: 2
notes:
  - Paint tile 3 with colour 1. Then the tiles 1 to 4 all have colour 1.
  - You can paint all tiles but one, so the stripe can cover the whole path.
hints:
  - Look at one stretch of the path. Which colour should you keep, and how many tiles must you paint?
  - A stretch works if its length minus its most common colour is at most k. If a stretch works, so does each shorter one inside it. How does that help you to move both ends?
  - Move the right end one tile at a time and count the colours. If too many tiles must be painted, move the left end by one tile as well. The stretch never has to get shorter, because you only look for a longer one.
quiz:
  options: [union-find, heaps, tries]
  tell: >-
    You look for the longest stretch with a rule, and a shorter stretch never breaks the rule. So both ends only move forward.
thinking:
  limits: >-
    There are up to 200,000 tiles, so there are about 20 billion stretches. You cannot look at each one.
  slow: >-
    Start at each tile, walk to the right, and count the colours until too many tiles must be painted.
  pattern: >-
    The longest stretch with a rule often calls for a window with two ends. The hard part here is the most common colour, because it can change when a tile leaves.
  build: >-
    Keep a count for each colour and the highest count that you have ever seen in a window. Add the tile at the right end. If the length minus the highest count is more than k, let one tile leave on the left. So the window slides with the same length, or it grows by one. Whenever it is longer than ever before, save the length and the place.
  corners: >-
    You do not have to use all k tiles, so the stripe cannot be longer than the path. The colours can be up to n, so 26 counters are not enough. For equal lengths, the first stretch counts, so only save a longer one.
complexity:
  time: O(n)
  space: O(n)
  why: Each tile enters the window once and leaves it at most once.
method:
  name: A window that never shrinks
  spot:
    - The longest stretch that needs at most k repairs
    - A shorter stretch inside a good one is good, too
    - Only longer results are interesting
  steps:
    - Add one item on the right and update its count.
    - Update the highest count that was ever reached.
    - If the window is too long for this count, let one item leave on the left.
    - Save the window when it is longer than before.
  why: >-
    The highest count is not lowered when a tile leaves, so it can be too high for the current window. This does no harm. The window has the length of the best stretch so far, and it can only grow when some colour reaches a new highest count. At that moment, the count is real, because it was just reached in this window. So each saved length is possible. And a longer stretch cannot be missed, because its colour would reach a new highest count when the right end gets there.
ways:
  - name: Each start on its own
    time: O(n²)
    note: Good for checking.
  - name: One window for each colour
    time: O(n)
    note: Look at the places of one colour as a list, and move two ends in it. All lists together have n places.
  - name: Search for the length in halves
    time: O(n log n)
    note: If one length works, all shorter ones work. Test a length with a window of fixed size.
  - name: A window that never shrinks
    time: O(n)
    note: The shortest code.
tips:
  - Write the rule as a formula first, which is length minus highest count ≤ k. The code follows from it.
  - If you do not trust the old highest count, use one window for each colour. It is as fast and easier to prove.
  - Test with k = 0. Then the answer is the longest stretch that has one colour already.
twists:
  - change: Only one certain colour is available for painting.
    then: Count the other tiles in the window, and keep at most k of them.
  - change: Each tile has its own price for painting.
    then: Use one window for each colour, and add up the prices in it.
  - change: What is the smallest k for a stripe of a given length?
    then: Slide a window of this length and keep its highest count exactly, with counts of counts.
practice:
  name: Longest Repeating Character Replacement
  url: https://leetcode.com/problems/longest-repeating-character-replacement/
bug:
  hints:
    - In the samples, no tile that has left the window is counted again later.
    - A colour appears once at the beginning and once at the end. Can both tiles help the same short window?
  broken: 'if (right - left + 1 - most > k) left++'
  fixed: 'if (right - left + 1 - most > k) count[tiles[left++]]--'
  why: The broken line moves the left end, but the tile that leaves is still counted. So tiles far apart add up, and the stripe seems longer than it can be.
---
A garden path has `n` tiles in a row, and each one has a colour. You have enough paint for `k` tiles, in all colours that you need.

You want one stripe of neighbouring tiles that all have the same colour. How long can it be?

## Input

The first line has `n` and `k`. The second line has the `n` colours as numbers.

## Output

Print the largest length, and the number of the first tile of this stripe. If there are several such stripes, choose the one that begins first.

## Limits

- `1 ≤ n ≤ 200,000`
- `0 ≤ k ≤ n`
- each colour is a number from `1` to `n`
