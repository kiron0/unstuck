---
title: Boots by size
level: medium
topic: greedy
added: 2026-12-30T13:30:00+06:00
summary: Small, medium and large boots stand in a mixed row. Sort them by size with as few swaps as possible.
time: 1
memory: 256
samples: 2
notes:
  - The boots at places 1 and 3 swap, then those at 2 and 6, and then those at 4 and 5. Each swap puts two boots right.
  - The first three boots must go around in a circle, and that takes two swaps. The last one is already right.
hints:
  - You know what the row looks like in the end. First come all small boots, then all medium ones, then all large ones. So you know where each part begins.
  - The best swap puts two boots right at once. When is that possible?
  - After all such swaps, the wrong boots come in groups of three. One stands where the second belongs, the second where the third belongs, and the third where the first belongs. How many swaps does such a group need?
quiz:
  options: [shortest-paths, tries, fenwick-trees]
  tell: >-
    A swap can put at most two boots right. Doing all such swaps first is never a mistake, and what is left has only one form.
thinking:
  limits: >-
    There are up to 200,000 boots, so trying swaps is hopeless. But there are only three sizes, so there are only nine kinds of boots, by their size and by the part where they stand.
  slow: >-
    Try all swaps from each row that you can reach, until the row is sorted. Even with 12 boots, that takes very long.
  pattern: >-
    It does not matter which small boot goes where, only how many boots of each size stand in each part. So the whole question is about a few numbers.
  build: >-
    Sort a copy of the row to see which size belongs to each place. For each place with a wrong boot, count the pair of the size that stands there and the size that belongs there. A small boot in the medium part and a medium boot in the small part can swap directly, so take the smaller of these two counts. Do the same for the other two pairs of parts. All boots that are still wrong form groups of three, and each group takes two swaps.
  corners: >-
    A size can be missing, and then its part is empty. A sorted row needs 0 swaps. All groups of three turn in the same direction, because two groups with different directions would have direct swaps left.
complexity:
  time: O(n)
  space: O(n)
  why: Counting the sizes gives the finished row, and one walk compares it with the row now. After that, only a few numbers are added.
method:
  name: Count what stands where
  spot:
    - Only a few different values
    - The finished order is known
    - Any two things can swap places
  steps:
    - Find out which value belongs to each place.
    - Count the pairs of what is there and what belongs there.
    - Take all direct swaps.
    - Add two swaps for each group of three that is left.
  why: >-
    Draw an arrow from the part where each wrong boot stands to the part where it belongs. For each part, as many arrows leave as arrive, so the arrows can be split into circles of two and of three parts. A circle with two boots needs one swap, and a circle with three needs two. One swap can raise the number of circles by at most one, and in the end each boot is its own circle. So the fewest swaps are the number of boots minus the largest possible number of circles. Circles of two are the shortest ones with wrong boots, so taking as many of them as possible gives the most circles.
ways:
  - name: Try swaps, row by row
    time: exponential
    note: Good for testing with up to about 8 boots.
  - name: Swap boots one after another in a clever order
    time: O(n)
    note: First all direct swaps, then the circles. This also gives you the swaps themselves.
  - name: Only count
    time: O(n)
    note: The shortest way when the number is enough.
tips:
  - You do not need a real sort. Count the sizes, and you know the borders of the three parts.
  - Do not divide the number of wrong boots by two. That is only right if all of them can swap directly.
  - Check your result with a small search over all rows of up to 7 boots.
twists:
  - change: Only neighbours can swap.
    then: The answer is the number of pairs in the wrong order. Count it with three counters.
  - change: You want to sort the row in one walk and do not count the swaps.
    then: Use three borders. Small boots go to the front border, large ones to the back border, and medium ones stay.
  - change: There are many different sizes, and all are different.
    then: The circles are fixed, so follow them. The answer is n minus the number of circles.
practice:
  name: Sort Colors
  url: https://leetcode.com/problems/sort-colors/
bug:
  hints:
    - The samples have at most one circle of three boots.
    - What happens with two circles of three? How many boots are wrong, and how many swaps do they need?
  broken: const swaps = Math.ceil(wrong / 2)
  fixed: const swaps = direct + ((wrong - 2 * direct) / 3) * 2
  why: The broken line hopes that each swap puts two boots right. For one circle of three boots, rounding up gives 2, which is right by luck. But two circles have 6 wrong boots and need 4 swaps, not 3.
---
In the hall of a kindergarten, `n` rubber boots stand in a long row. Each one is small, medium or large. After a rainy walk, they are all mixed up.

You want all small boots on the left, then all medium ones, then all large ones. In one step, you take any two boots and swap their places. They do not have to stand side by side.

What is the fewest swaps that you need?

## Input

The first line has `n`. The second line has `n` numbers, the boots from left to right. A small boot is `1`, a medium one is `2`, and a large one is `3`.

## Output

Print the fewest swaps.

## Limits

- `1 ≤ n ≤ 200,000`
