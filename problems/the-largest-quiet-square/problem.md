---
title: The largest quiet square
level: medium
topic: prefix-sums
added: 2027-01-02T02:12:00+06:00
summary: Each field of a meadow has some ants. Find the largest square for a tent with at most s ants in it.
time: 1
memory: 256
samples: 2
notes:
  - The square with the side 2 in the bottom left corner has 1 + 0 + 0 + 2 = 3 ants. Each square with the side 3 has more than 4 ants.
  - Each single field already has more than 2 ants, so the side is 0.
hints:
  - How can you get the number of ants in any square with only a few steps? Think of a table that you prepare once.
  - With this table, one square is fast. But there are many corners and many sides. If a square with the side 5 is quiet, what do you know about smaller squares inside it?
  - You only care about a side that is larger than the best one so far. So try just this one side for each corner. Can the best side ever have to grow by 2 at once?
quiz:
  options: [binary-search, dynamic-programming, two-pointers]
  tell: >-
    Sums of many squares in a grid are needed. A table of totals from the top left corner gives each of them with four values.
thinking:
  limits: >-
    The meadow has up to 800 × 800 = 640,000 fields. There are far more squares than that. So each field may be used as a corner only a few times, and each sum must be fast.
  slow: >-
    For each corner and each side, add up all fields of the square.
  pattern: >-
    There are no negative numbers, so a part of a quiet square is quiet too. So the question is only: can the best side grow by one?
  build: >-
    Build a table where each entry is the number of ants in the rectangle from the top left corner of the meadow to this field. Go through all fields as bottom right corners. Try the square with the side best + 1, if it lies in the meadow. Its sum is the total at the corner, minus the part above, minus the part to the left, plus the part that was taken away twice. If it is at most s, the best side grows by 1.
  corners: >-
    The answer can be 0 if each single field has too many ants. The whole meadow can be quiet, and then the shorter side is the answer. The meadow may be longer than wide. Use an extra row and column of zeros, so that no field at the border is a special case.
complexity:
  time: O(h × w)
  space: O(h × w)
  why: The table takes one step for each field, and each corner tries one square.
method:
  name: Table of totals, and only try to grow
  spot:
    - Sums of rectangles in a grid
    - No negative numbers
    - The largest size is asked
  steps:
    - Build the table of totals from one corner.
    - Get each sum with four values.
    - For each place, try only the best size plus one.
    - Let the best size grow if it works.
  why: >-
    The sum from four values is right, because the part above and the part to the left overlap in exactly the rectangle that is added again. Now suppose that the largest quiet square has the side x and its bottom right corner at some field. Inside it, there is a square with the side 1 in the top left, one with the side 2 that shares this top left corner, and so on. Their bottom right corners lie on a diagonal and come in this order. All of them are quiet, as parts of a quiet square. So when we get to the corner for the side i, the best side is at least i - 1 already, and the side i is tried or is no longer needed. At the last corner, the best side is at least x.
ways:
  - name: Add up each square
    time: O(h × w × m³)
    note: Here m is the shorter side. Good for testing.
  - name: Table and halving
    time: O(h × w × log(m))
    note: Guess the side, and check all squares with this side. Halve the range, because smaller sides always work too.
  - name: Table and growing
    time: O(h × w)
    note: The best side only grows, and each corner is tried once.
tips:
  - For sums of rectangles, prepare a table of totals once. Each sum then takes four values.
  - If you look for the largest size, do not try sizes that cannot improve the best one.
  - Give such a table an extra row and an extra column of zeros.
twists:
  - change: The numbers can be negative.
    then: A part of a good square may be bad. Then all sides must be tried for each corner.
  - change: A rectangle with any two sides is allowed, and the area should be large.
    then: Fix the top and the bottom row, and move two ends from left to right.
  - change: The ants change, and the question is asked again and again.
    then: Use a Fenwick tree in two directions for the sums.
practice:
  name: Maximum Side Length of a Square with Sum Less than or Equal to Threshold
  url: https://leetcode.com/problems/maximum-side-length-of-a-square-with-sum-less-than-or-equal-to-threshold/
bug:
  hints:
    - In the samples, the broken sums lead to the same answer.
    - Try a meadow with 3 × 3 fields and 2 ants on each, with s = 6. Look at the square with the side 2 in the bottom right. Which field is taken away twice?
  broken: 'const ants = at(row, column) - at(row - side, column) - at(row, column - side)'
  fixed: 'const ants = at(row, column) - at(row - side, column) - at(row, column - side) + at(row - side, column - side)'
  why: The part above and the part to the left overlap. The broken line takes this overlap away twice, so some squares seem to have fewer ants than they do.
---
A meadow has `h` rows with `w` fields each. You know how many ants live on each field.

You want to put up a square tent that covers whole fields. Its sides go along the rows and columns. There may be at most `s` ants under the tent.

How many fields long can the side of the tent be? If even a single field has too many ants everywhere, the answer is `0`.

## Input

The first line has `h`, `w` and `s`. Each of the next `h` lines has `w` numbers, the ants on the fields.

## Output

Print the largest possible side.

## Limits

- `1 ≤ h, w ≤ 800`
- each field has from `0` to `1,000` ants
- `0 ≤ s ≤ 1,000,000,000`
