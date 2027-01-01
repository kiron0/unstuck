---
title: Square panes from one sheet
level: medium
topic: dynamic-programming
added: 2027-01-01T15:24:00+06:00
summary: Cut a sheet of glass into squares. Each cut goes straight through one whole piece. How few cuts are enough?
time: 2
memory: 256
samples: 2
notes:
  - Cut off a 3 by 3 square. From the 3 by 2 piece that is left, cut off a 2 by 2 square. Then one more cut makes two squares of 1 by 1.
  - The sheet is already a square.
hints:
  - After the first cut, there are two separate sheets. What do you have to know about them?
  - You need the smallest number of cuts for each of them, and nothing else. So how many different sheets can ever appear?
  - Only sheets that are not larger than the first one. So fill a table for all heights and widths from small to large. For each sheet, try every straight cut.
quiz:
  options: [greedy, backtracking, number-theory]
  tell: >-
    Each step splits a thing into two smaller things of the same kind, and the best step is not clear. So solve all small ones first.
thinking:
  limits: >-
    Both sides are at most 400, so there are 160,000 different sheets. Each of them has at most 800 possible first cuts. By the symmetry, only half of them are needed, so there are about 32,000,000 steps.
  slow: >-
    Try all first cuts, and for each of them, all ways to cut both parts. Without a table, the same sheets are solved again and again.
  pattern: >-
    It is tempting to cut off the largest possible square each time. But this is not always the best. A sheet of 6 by 5 shows it. So no simple rule is known, and all cuts have to be compared.
  build: >-
    Let the table hold the fewest cuts for each height and width. A square needs 0. For any other sheet, try each cut across the width and each cut across the height. The price is 1 plus the entries of both parts. Cuts beyond the middle give the same two parts again, so stop there.
  corners: >-
    A square needs no cut. A sheet with one side of 1 can only be cut into squares of 1 by 1. Only whole numbers are allowed for the lengths. It does not matter which side is the height.
complexity:
  time: O(a × b × (a + b))
  space: O(a × b)
  why: There is one entry for each size. For each entry, all cuts in both directions are tried once.
method:
  name: A table for all sizes, the first cut decides
  spot:
    - A thing is split into two of the same kind
    - Only the size of a part matters
    - There are not many different sizes
  steps:
    - Write down the sizes that need nothing.
    - Go from small sizes to large ones.
    - Try every first step for each size.
    - Add the results of both parts.
  why: >-
    Take a best way for some sheet that is not a square. It has a first cut, and this cut makes two sheets. All later cuts work on one of them or on the other, never on both. So the total is 1 plus the cuts for the first part plus the cuts for the second part. Both parts must be solved as well as possible, or the whole way could be improved. The table tries every possible first cut, and the entries of both parts are smaller sheets, so they are already right. So each new entry is right as well. The position of a part does not matter, and neither does the order in which the two parts are finished. That is why the size alone is enough.
ways:
  - name: Try everything
    time: huge
    note: The same function without a table. It is fine for sheets up to about 10 by 10.
  - name: Always the largest square
    time: O(log a)
    note: Very fast, but wrong for some sizes, like 6 by 5. It gives only an upper limit.
  - name: Table for all sizes
    time: O(a × b × (a + b))
    note: Simple and always right.
tips:
  - Before you trust a greedy rule, compare it with a table for all small sizes. Here, the first mistake shows up at 6 by 5.
  - Use the symmetry. The entry for 3 by 5 is the same as for 5 by 3, and a cut at 2 of 5 is the same as one at 3.
  - Ask if the cuts must go all the way through. If not, the problem is a different one.
twists:
  - change: The cuts do not have to go straight through the whole piece.
    then: Then there are better patterns in some cases, and a table over sizes is not enough. Small sheets can be solved by a search that fills the lowest corner first.
  - change: Each cut costs as much as its length.
    then: Use the length in place of 1. The table stays the same.
  - change: The sheet has some flaws, and a pane may have at most one of them.
    then: Now the position matters. Use a table over all four borders of a piece, which works only for small sheets.
practice:
  name: Rectangle Cutting
  url: https://cses.fi/problemset/task/1744
bug:
  hints:
    - In the samples, it is best to cut off the largest square each time.
    - Look at a sheet of 6 by 5. Try to cut the side of 5 into 3 and 2. How many cuts do you need then?
  broken: 'for (let cut = height; cut < width; cut += width) {'
  fixed: 'for (let cut = 1; 2 * cut <= width; cut++) {'
  why: The broken line tries only the cut that makes the largest square. Sometimes it is better to make two parts that are not squares, but fit well on their own.
---
A glazier has one sheet of glass with a height of `a` and a width of `b`. It should be cut into square panes, and no glass may be left over. The panes can have different sizes, but all sides are whole numbers.

With each cut, the glazier takes one piece and cuts it into two smaller rectangles. The cut is parallel to the sides and goes straight through the whole piece. Pieces cannot be stacked, and glass cannot be glued together again.

What is the smallest number of cuts until all pieces are squares?

## Input

The first line has `a` and `b`.

## Output

Print the smallest number of cuts.

## Limits

- `1 ≤ a, b ≤ 400`
