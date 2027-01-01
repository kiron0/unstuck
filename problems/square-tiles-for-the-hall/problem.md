---
title: Square tiles for the hall
level: hard
topic: backtracking
added: 2027-01-01T02:23:00+06:00
summary: Cover a floor completely with square tiles of any size. How few tiles are enough?
time: 3
memory: 256
samples: 2
notes:
  - One tile of 2 by 2 and two tiles of 1 by 1 cover the floor.
  - Tiles with the sides 5, 3, 2, 1 and 1 are enough, and four tiles are not.
hints:
  - Is it always best to lay the largest possible tile first? Try a floor of 5 by 6.
  - You have to try different tiles. But where should the next tile go, so that you never look at the same floor twice in another order?
  - Always fill the lowest free place, and the leftmost one of these. Store only how high each column is filled. Try all sizes that fit there, large ones first, and give up as soon as you have used as many tiles as in the best floor so far.
quiz:
  options: [dynamic-programming, greedy, bitmask-dp]
  tell: >-
    The floor is tiny, and no simple rule finds the best tile. So try all possibilities in a fixed order, and turn back as soon as it cannot get better.
thinking:
  limits: >-
    The sides are at most 13. A good floor has at most about 8 tiles, so the search is not deep. But without turning back early, there are far too many ways to lay small tiles.
  slow: >-
    Go through the floor field by field, and try every tile size at the first free field. Without a limit for the number of tiles, this is only fast enough for about 6 by 6.
  pattern: >-
    There is no safe greedy choice here. A split into two smaller floors with a straight cut is not enough either, because for 11 by 13, the best floor has no such cut. So a search is needed, and it needs a fixed order and a good limit.
  build: >-
    Keep the filled height of each column. Find the lowest height, and the first column that has it. Count how many columns next to it have the same height. This and the free height limit the size of the tile. For each size from large to small, raise these columns, search on with one more tile, and lower them again. If all columns are full, store the number of tiles as the new best.
  corners: >-
    If both sides are equal, one tile is enough. With a side of 1, you need as many tiles as the other side is long. Do not forget to take a tile away again before you try the next size.
complexity:
  time: exponential
  space: O(w)
  why: The number of floors that are tried cannot be given by a simple formula. With at most 13 columns and an early stop, it is small enough.
method:
  name: Fill the lowest corner, stop at the best so far
  spot:
    - A tiny board that must be covered completely
    - Greedy choices fail on small examples
    - The number of pieces should be small
  steps:
    - Choose one fixed place that has to be filled next.
    - Try every piece that fits there, large ones first.
    - Stop if you cannot beat the best result.
    - Take the piece away again.
  why: >-
    In every complete floor, some tile covers the lowest free place on the left. Everything below it is filled, and to the left there is a filled column or the wall, so this place must be the lower left corner of the tile. The search tries every size that fits there. So it follows every possible floor, in exactly one order. Only those are left out that already have as many tiles as the best one, and they cannot be better. Large tiles come first, so a good result is found early, and then the limit cuts off most of the other ways.
ways:
  - name: Field by field
    time: exponential
    note: Mark each field, and allow one more tile in each round until it works. Good for testing small floors.
  - name: Straight cuts only
    time: O(h × w × (h + w))
    note: Split the floor into two rectangles in all ways, and store the results. It is fast, but wrong for 11 by 13.
  - name: Heights with a limit
    time: exponential
    note: One number for each column describes the whole floor.
tips:
  - Always fill the place with the fewest possibilities. Here, it is a corner, because the tile can only grow in one direction.
  - A good first result makes the search much faster. So try the most promising choice first.
  - Test your greedy idea on small cases before you trust it. For 5 by 6, it needs six tiles, but five are enough.
twists:
  - change: The tiles may only have sides that are powers of 2.
    then: Now greedy works, because larger tiles can always be split into smaller ones. Lay as many of the largest tiles as possible.
  - change: You have only a few tiles of each size.
    then: Count how many of each size are left, and skip the sizes that are used up.
  - change: Each tile size must be used at most once.
    then: This is the old puzzle of the perfect rectangle. The same search works, but only very few floors have a solution.
practice:
  name: Tiling a Rectangle with the Fewest Squares
  url: https://leetcode.com/problems/tiling-a-rectangle-with-the-fewest-squares/
bug:
  hints:
    - In the samples, it is right to lay the largest possible tile each time.
    - The floor is 5 by 6. What do you get if you begin with a tile of 5 by 5? And with a tile of 3 by 3?
  broken: 'for (let size = most; size >= most; size--) {'
  fixed: 'for (let size = most; size > 0; size--) {'
  why: The broken line tries only the largest tile at each place. Sometimes a smaller tile leaves a rest that is much easier to fill.
---
An old hall gets a new floor. The floor is `h` metres long and `w` metres wide.

The tiler has only square tiles, but in every size from 1 by 1 metre, 2 by 2 metres and so on. Tiles cannot be cut. They may not lie on top of each other, and they may not stick out of the hall. At the end, the whole floor must be covered.

Each tile is heavy work, no matter how large it is. What is the smallest number of tiles?

## Input

The first line has `h` and `w`.

## Output

Print the smallest number of tiles that cover the floor.

## Limits

- `1 ≤ h, w ≤ 13`
