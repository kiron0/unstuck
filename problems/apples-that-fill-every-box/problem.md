---
title: Apples that fill every box
level: medium
topic: prefix-sums
added: 2027-01-01T10:24:00+06:00
summary: Take out the shortest row of sacks, so that the apples in the other sacks fill all boxes exactly.
time: 2
memory: 256
samples: 2
notes:
  - There are 15 apples. Without the sacks with 1 and 2, there are 12 left, and these fill 2 boxes. No single sack does it.
  - There are 20 apples, which already fill 5 boxes. So nothing has to be taken out.
hints:
  - You do not need the number of apples in the row that you take out, only its remainder. Which remainder must it have?
  - It must be the remainder of all apples together. Now write the row as a running total at its end minus a running total before it.
  - So for each end, you know the remainder that the earlier running total must have. Keep the last place of each remainder in a map, because the last one gives the shortest row.
quiz:
  options: [two-pointers, queues, binary-search]
  tell: >-
    A connected row is asked, and its sum matters only after division. So compare the remainders of running totals.
thinking:
  limits: >-
    There are up to 200,000 sacks. Trying all rows would be 20,000,000,000 of them. A window with two moving ends does not help either, because remainders do not simply grow. With a map, one walk is enough.
  slow: >-
    Try each row of sacks. Keep its sum while it gets longer, and check if the rest can be divided by the size of a box.
  pattern: >-
    Two running totals with the right distance in their remainders enclose a row that you can take out. For each end, only the nearest such beginning is interesting.
  build: >-
    Let extra be the remainder of all apples. Walk along the sacks and keep the running total as a remainder. First save the current place for this remainder. Then look up the place with the remainder total minus extra. The distance between both places is the length of a row that works. Save the smallest one. At the end, it must be smaller than n.
  corners: >-
    If nothing is left over, the answer is 0. At least one sack must stay, so if only the whole row works, print -1. Before the first sack, the running total is 0, and this place counts as well. The difference of two remainders can be negative, so add the size of a box first.
complexity:
  time: O(n)
  space: O(n)
  why: For each sack, there is one entry and one question in the map.
method:
  name: Last place of each remainder
  spot:
    - A connected row is taken out or kept
    - Only the remainder of its sum matters
    - The shortest row is asked
  steps:
    - Find the remainder that the row must have.
    - Walk along with the running total as a remainder.
    - Save the last place of each remainder.
    - Look up the partner, and compare the lengths.
  why: >-
    The rest can be divided by the size of a box exactly if the row that goes has the same remainder as all apples together. A row from behind place i up to place j has the sum total(j) - total(i). So its remainder is right exactly if total(i) has the remainder of total(j) - extra. For a fixed j, this is one single remainder. All places i with this remainder give a row that works, and the last one of them gives the shortest. The map always holds this last place, since later places replace earlier ones. So for each end, the shortest row is found, and the best of them is the answer.
ways:
  - name: Try all rows
    time: O(n²)
    note: Good for testing.
  - name: Sort by remainder
    time: O(n log n)
    note: Sort all places by remainder, and search for the nearest partner by halving. No map is needed.
  - name: Map of last places
    time: O(n)
    note: One walk.
tips:
  - If something is taken out of the middle, think about the part that goes. It is connected, and the rest is not.
  - For the shortest row, keep the last place of a remainder. For the longest one, keep the first place.
  - Save the current place before you ask. Then a left over of 0 gives the length 0 without a special case.
twists:
  - change: The sacks that you take out do not have to be next to each other.
    then: This is a different problem. Keep the fewest sacks for each remainder in a table. It needs small boxes.
  - change: How many rows can you take out so that the rest fits?
    then: Save in the map how often each remainder appeared, and add up these numbers.
  - change: You want to keep a connected row and not take one out.
    then: Now the row itself needs the remainder 0. Look for two equal remainders of running totals, and keep the first place of each.
practice:
  name: Make Sum Divisible by P
  url: https://leetcode.com/problems/make-sum-divisible-by-p/
bug:
  hints:
    - In the samples, there is always a solution.
    - There are two sacks with 1 and 2 apples, and a box holds 5. What does the code answer, and is this allowed?
  broken: 'return String(shortest <= n ? shortest : -1)'
  fixed: 'return String(shortest < n ? shortest : -1)'
  why: Taking out all sacks always leaves 0 apples, and this looks like a solution. But at least one sack has to stay.
---
In an orchard, `n` sacks of apples stand in a row. The apples go into boxes, and each box holds exactly `p` apples. Only full boxes can be sold, and no apple may be left over.

If the apples do not fit, you may take out some sacks for the neighbours. These sacks must stand next to each other in the row, because your cart stops only once. At least one sack has to stay.

What is the smallest number of sacks that you have to take out, so that the apples in all other sacks fill the boxes exactly?

## Input

The first line has `n` and `p`. The second line has `n` numbers, the apples in each sack from left to right.

## Output

Print the smallest number of sacks to take out. If you do not have to take out any, print `0`. If it is not possible, print `-1`.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ p ≤ 1,000,000,000`
- each sack has from `1` to `1,000,000,000` apples
