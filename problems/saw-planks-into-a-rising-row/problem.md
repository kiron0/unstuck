---
title: Saw planks into a rising row
level: hard
topic: greedy
added: 2027-01-02T07:12:00+06:00
summary: Saw planks into two pieces until no piece is longer than the next one. How few cuts are enough?
time: 1
memory: 256
samples: 2
notes:
  - Saw the plank with the length 9 into 3, 3 and 3. This takes two cuts, and then all pieces in the row have the length 3.
  - The row is fine already.
hints:
  - Which plank should never be cut? Look at the last one.
  - Now look at the plank before it. How many pieces do you need at least, if no piece may be longer than the next plank?
  - The number of pieces is fixed now, but not their lengths. Which lengths are best for the planks further to the left?
quiz:
  options: [dynamic-programming, binary-search, stacks]
  tell: >-
    Going from the back, one choice for each plank is best for everything that follows. There is never a reason to change it later.
thinking:
  limits: >-
    There are up to 100,000 planks with lengths up to 1,000,000,000. So the pieces cannot be made one by one, and each plank needs a formula.
  slow: >-
    Try all ways to saw each plank into whole pieces, and keep the best result for each length of the first piece.
  pattern: >-
    The last plank sets the limit for the one before it, and so on. So go from the right to the left.
  build: >-
    Start with the last plank as the limit. For each plank to the left, divide its length by the limit and round up. This is the number of pieces, and the number of cuts is one less. Make the pieces as equal as possible. Then the shortest piece has the length divided by the number of pieces, rounded down. This is the new limit for the next plank.
  corners: >-
    If the length is not larger than the limit, there is one piece and no cut, and the plank itself is the new limit. The new limit is the shortest piece and not the old limit. The number of cuts can be much larger than 1,000,000,000.
complexity:
  time: O(n)
  space: O(1)
  why: Each plank needs one division.
method:
  name: From the back with the best limit
  spot:
    - A row must rise
    - Values can only be split into smaller ones
    - The fewest splits are asked
  steps:
    - Start at the end that needs no change.
    - Use as few pieces as the limit allows.
    - Make the pieces as equal as possible.
    - Pass the shortest piece on.
  why: >-
    The pieces of a plank must fit in front of the next piece on the right, so each one is at most as long as the limit. This gives the smallest number of pieces. For a fixed number of pieces, the shortest one is longest if all are nearly equal, and a larger limit is never worse for the planks on the left. So only one question is open. Could it be good to use more pieces here to save cuts later? No, because more pieces make the shortest one shorter and not longer. So fewest cuts and the largest limit come from the same choice, and this choice is best at every plank. And cutting the last plank would only make the first limit smaller.
ways:
  - name: Try all ways to saw
    time: far too much
    note: For short planks only. Good for testing.
  - name: Piece by piece
    time: O(number of pieces)
    note: Cut off pieces one by one. This is right if the lengths are chosen well, but there can be too many pieces.
  - name: From the back with a division
    time: O(n)
    note: One number for the limit and one for the cuts.
tips:
  - If a rule compares each item with the next one, try to go from the end that is free.
  - To split a number into k parts, where the smallest part is as large as possible, make the parts nearly equal.
  - Rounding up a / b without decimals is (a + b - 1) / b with whole numbers.
twists:
  - change: The row must fall from left to right.
    then: Do the same from the left side.
  - change: Two planks next to each other can be glued together, and nothing can be cut.
    then: Go from the left and keep the last sum as small as possible. This needs a table with the best earlier end.
  - change: Each cut wastes one unit of wood.
    then: A plank with the length v and k pieces only gives v - k + 1 units. Find the smallest k with a formula or by halving.
practice:
  name: Minimum Replacements to Sort the Array
  url: https://leetcode.com/problems/minimum-replacements-to-sort-the-array/
bug:
  hints:
    - In the samples, each plank can be sawn into equal pieces.
    - Try the planks 4, 7 and 5. The plank with the length 7 needs two pieces. How long is the shorter one at best, and what does this mean for the first plank?
  broken: 'limit = Math.min(limit, planks[i])'
  fixed: 'limit = Math.floor(planks[i] / pieces)'
  why: The next plank on the left must fit in front of the shortest piece. The broken line uses the old limit, although not every piece is that long.
---
There are `n` planks in a row. You want the row to rise. This means that no plank may be longer than the one directly to its right.

With a saw, you can cut a plank into two pieces. Both pieces must have a whole length of at least 1, and together they are as long as the plank was. The two pieces stay at the place of the plank, in any order. Pieces can be cut again.

You cannot move planks to other places, and nothing can be made longer. How many cuts do you need at least?

## Input

The first line has `n`. The second line has the `n` lengths from left to right.

## Output

Print the smallest number of cuts.

## Limits

- `1 ≤ n ≤ 100,000`
- each length is from `1` to `1,000,000,000`
