---
title: Patches on the quilt
level: medium
topic: hashing
added: 2026-12-30T11:20:00+06:00
summary: Coloured patches lie on an old quilt. How many different shapes are there, if you may turn and flip each patch?
time: 4
memory: 256
samples: 2
notes:
  - There are two corners with three squares, a row of three squares and a single square. If you turn one of the corners, it looks like the other one.
  - The squares only touch at their corners, so there are five patches with one square each.
hints:
  - Find each patch first, by walking from a square to its neighbours. How could you write down its shape so that the place on the quilt does not matter?
  - Move it into the upper left corner and list its squares row by row. Two patches with the same list have the same shape. But a turned patch still gives another list.
  - There are only eight ways to lay a patch down, four turns and the same after a flip. Make the list for all eight and always keep the smallest one. Then all patches with the same shape get the same name.
quiz:
  options: [greedy, shortest-paths, dynamic-programming]
  tell: >-
    You have to find out which things are equal, and there are too many pairs to compare. If equal things get the same name, a map can count them.
thinking:
  limits: >-
    The quilt has up to 250,000 squares, so there can be 125,000 patches. Comparing each pair would take billions of comparisons.
  slow: >-
    Compare each patch with all shapes that you have seen before. For each pair, turn and flip one of them in eight ways.
  pattern: >-
    Do not compare, but give names. If two patches have the same shape, they must get the same name, and if not, they must get different ones.
  build: >-
    Collect the squares of a patch with a list of open squares. Turn all of them by a quarter with (y, x) to (x, -y). Do this four times, flip the patch, and turn it three more times. Each time, move it so that its smallest row and column are 0, turn each square into one number, and sort these numbers. The smallest of the eight lists is the name. Count the names in a map.
  corners: >-
    A letter S and its mirror image are equal only after a flip, so four turns are not enough. When you turn a square into one number, use the same width for all patches. Otherwise, a row of four and a block of two by two can get the same numbers. A patch can cover the whole quilt, so avoid deep recursion.
complexity:
  time: O(r × c × log(r × c))
  space: O(r × c)
  why: Each square belongs to one patch and appears in eight lists. These lists are sorted, and that gives the logarithm.
method:
  name: One name for all forms
  spot:
    - Things count as equal after certain changes
    - There are only a few such changes
    - You want groups of equal things
  steps:
    - List all forms that count as equal.
    - Bring each form into a fixed position.
    - Take the smallest form as the name.
    - Count the names in a map.
  why: >-
    Two patches with the same shape have the same eight forms, only in another order. So the smallest one is the same for both. If two patches have the same name, one form of the first is equal to one form of the second. Then you can turn and flip the first one until it lies exactly on the second. So the names are equal exactly when the shapes are.
ways:
  - name: Compare with all known shapes
    time: O(s × r × c)
    note: Here s is the number of different shapes. It is fine for small quilts.
  - name: Smallest of eight lists
    time: O(r × c × log(r × c))
    note: Always exact, and easy to check by hand.
  - name: Distances between all squares
    time: O(k²)
    note: For a patch with k squares, add up something for each distance between two squares. It stays the same after turns and flips, but two different shapes could get the same value by bad luck.
tips:
  - Check your turn with one square. If you do it four times, you must be back where you started.
  - To make a name from numbers, put a sign between them. Otherwise, 1 and 12 look like 11 and 2.
  - The same idea finds words made of the same letters. There, the name is the word with its letters sorted.
twists:
  - change: Patches may be turned but not flipped.
    then: Make only the four turned lists.
  - change: Patches also touch at corners.
    then: Only the walk changes. Go to all eight neighbours.
  - change: A larger patch counts as the same if it has the same shape in another size.
    then: First make each patch smaller by the largest number that divides the lengths of all its straight parts.
practice:
  name: Number of Distinct Islands II
  url: https://leetcode.com/problems/number-of-distinct-islands-ii/
bug:
  hints:
    - In the samples, each patch looks the same as its mirror image, perhaps after a turn.
    - Two patches look like the letters S and Z. Can you make them equal by turning only?
  broken: 'cells = cells.map(([y, x]) => [x, -y])'
  fixed: 'cells = cells.map(([y, x]) => (turn === 4 ? [y, -x] : [x, -y]))'
  why: The broken line only ever turns the patch and never flips it. So a patch and its mirror image get different names.
---
An old quilt is made of `r` rows with `c` small squares each. Some of them are coloured, and the others are white. Coloured squares that share a side belong to the same patch.

You want to make a new quilt with the same patches. You cut them out of plain cloth that looks the same on both sides, so you can turn and flip each patch. For each shape, you need one pattern made of paper.

How many paper patterns do you need? And how many patches can you cut with the one that you use most?

## Input

The first line has `r` and `c`. Each of the next `r` lines has `c` signs. A `#` is a coloured square and a `.` is a white one. There is at least one coloured square.

## Output

Print the number of different shapes, and the number of patches with the most common shape.

## Limits

- `1 ≤ r, c ≤ 500`
