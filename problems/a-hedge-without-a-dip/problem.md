---
title: A hedge without a dip
level: hard
topic: stacks
added: 2027-01-01T21:14:00+06:00
summary: Cut the bushes of a hedge so that none is lower than bushes on both sides of it. Keep as much as you can.
time: 2
memory: 256
samples: 2
notes:
  - Leave the bush of 6 as it is, and cut the last one from 4 to 2. Then the heights are 3, 6, 2, 2, which makes 13. With the last bush as the highest one, you would get 2, 2, 2, 4, and this is only 10.
  - The heights go up and then down, so nothing has to be cut.
hints:
  - What does a hedge without a dip look like from left to right? Where can the highest bush be?
  - Suppose you know which bush stays highest. How high can the others be, going away from it to the left and to the right?
  - Going to the left, each bush can be at most as high as the lowest limit on the way. Compute the sum of the left side for every possible highest bush in one pass. Which earlier bushes can you forget when a lower one comes?
quiz:
  options: [dynamic-programming, greedy, two-pointers]
  tell: >-
    The best sum up to a place depends on the nearest earlier place with a lower limit. A stack of rising limits always has this place on top.
thinking:
  limits: >-
    There are up to 200,000 bushes. Walking to both sides for each possible highest bush takes up to 40,000,000,000 steps. With a stack, both directions take one pass each.
  slow: >-
    For each bush as the highest one, walk to the left and to the right, keep the lowest limit so far, and add up the heights.
  pattern: >-
    A hedge without a dip goes up to one highest bush and then down. Once this bush is fixed, each side has one best solution, and the two sides do not disturb each other.
  build: >-
    Let left(i) be the best sum of all bushes up to i if the heights never fall on the way to i and bush i is not cut. Look for the nearest earlier bush p with a limit that is not higher than that of i. All bushes between p and i are cut to the height of i. So left(i) is left(p) plus the height of i times the distance. The stack gives p. Do the same from the other side. For each i, add both sums and subtract the height of i once.
  corners: >-
    Several bushes can have the same height at the top. There may be no earlier bush that is low enough. Then everything up to i gets the height of i. More than one bush can leave the stack at once. The sum can be up to 200,000,000,000,000.
complexity:
  time: O(n)
  space: O(n)
  why: Each bush goes onto the stack once and leaves it at most once, in both passes.
method:
  name: Sums with the nearest lower limit
  spot:
    - Heights go up to one top and then down
    - Each place has an upper limit
    - The best total is asked
  steps:
    - Fix the place of the top.
    - Keep a stack of rising limits.
    - Compute the best sum for each place from the left.
    - Do the same from the right.
    - Join both sums at the top.
  why: >-
    In a hedge without a dip, take a highest bush. To its left, the heights never fall towards it, because a fall would be lower than something before it and lower than the top. The same is true on the right side. If bush i is the top, it is best not to cut it, since a higher top never lowers the others. Going to the left, the height of a bush can be at most the lowest limit between it and i, and all bushes can reach this value at once. Up to the nearest bush p with a limit not above that of i, this lowest limit is the one of i itself. From p on, it is the same as if p were the top. So the sums build on each other, and trying each i as the top finds the best one.
ways:
  - name: Walk to both sides for each top
    time: O(n²)
    note: Simple, and fast enough for about 5,000 bushes.
  - name: Split at the lowest limit
    time: O(n log n)
    note: At the lowest bush, one side must be cut to its height. So take the better side and go on there. This needs a fast way to find the lowest bush of a stretch.
  - name: Two passes with a stack
    time: O(n)
    note: The sums of the left and right sides are ready for every top.
tips:
  - Describe the finished picture first. Here it is a shape with one top, and fixing the top makes the rest easy.
  - On a rising stack, the item below the new one is the nearest earlier one that is not higher.
  - Write one function for the left side, and use it again on the row turned around.
twists:
  - change: The chosen heights must be printed.
    then: Start at the best top, and go to both sides with the lowest limit so far.
  - change: The hedge should have a dip and no top, so it goes down and then up.
    then: Each side now rises away from the lowest bush. The sides are the same sums, but seen from the ends.
  - change: Cutting one unit has a different price for each bush.
    then: Keep the sum of the prices between two places too, and use it in place of the distance.
practice:
  name: Skyscrapers (hard version)
  url: https://codeforces.com/problemset/problem/1313/C2
bug:
  hints:
    - In the samples, at most one bush leaves the stack at a time.
    - Try the heights 4, 5, 1, 9. When the bush of 1 comes, which bushes before it are higher? How many of them does the broken code remove?
  broken: 'if (open.length > 0 && limits[open[open.length - 1]] > limits[i]) open.pop()'
  fixed: 'while (open.length > 0 && limits[open[open.length - 1]] > limits[i]) open.pop()'
  why: All higher bushes must leave the stack, not only the last one. Otherwise a higher bush stays below the new one, and its sum is used although it must be cut.
---
A hedge consists of `n` bushes in a row, and you know the height of each one. You can cut each bush to any whole height from `1` up to its height now, or leave it as it is.

The hedge must not have a dip. This means that no bush may have a higher bush somewhere to its left and also a higher bush somewhere to its right.

What is the largest possible sum of all heights after cutting?

## Input

The first line has `n`. The second line has the `n` heights from left to right.

## Output

Print the largest possible sum of the heights.

## Limits

- `1 ≤ n ≤ 200,000`
- the heights are from `1` to `1,000,000,000`
