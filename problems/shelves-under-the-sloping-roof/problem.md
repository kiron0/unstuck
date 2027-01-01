---
title: Shelves under the sloping roof
level: medium
topic: greedy
added: 2027-01-01T23:14:00+06:00
summary: Lower places under the roof can hold longer shelves. How many swaps of neighbours bring all shelves in order?
time: 1
memory: 256
samples: 2
notes:
  - Swap the two highest shelves, so that the one with length 0 is at the top. Then swap the two lowest shelves. Now the lengths are 0, 1, 1, 2 and 4, and all of them fit.
  - Two shelves have the length 3, but only the lowest place can hold such a shelf.
hints:
  - Begin with the highest place. Which shelves may stand there?
  - If several shelves fit at the highest place, which one costs the fewest swaps? Could it be better to take another one and save this one for later?
  - Go from top to bottom. At each place, take the nearest shelf below that fits, and bring it up with swaps. How does the order of the shelves in between change?
quiz:
  options: [dynamic-programming, graphs, binary-search]
  tell: >-
    The places get easier from top to bottom. A shelf that fits at one place also fits at all lower ones, so the nearest one can be taken at once.
thinking:
  limits: >-
    There are up to 2,000 shelves. Looking for the nearest shelf at each place takes at most about 2,000,000 steps. Trying all orders is impossible.
  slow: >-
    Try all orders in which every shelf fits, and count how many swaps of neighbours each one needs.
  pattern: >-
    The highest place is the hardest one. What fits there fits everywhere, so all shelves that fit are equally good for later. Only the number of swaps counts.
  build: >-
    For each place from top to bottom, look for the first shelf from there on with a length that fits. If there is none, print -1. Otherwise, add the number of shelves between the place and this shelf. Take the shelf out and put it in at the place. The shelves in between move down by one.
  corners: >-
    The order of the other shelves must stay the same. Do not just exchange two shelves that are far apart. Shelves with length 0 are allowed. The place with the number i can hold a length of exactly i - 1. If one place has no shelf that fits, there is no way at all.
complexity:
  time: O(n²)
  space: O(n)
  why: For each place, the shelves below are looked through once, and some of them move.
method:
  name: Fill the hardest place first
  spot:
    - Each place has a limit, and the limits only grow
    - Only neighbours can be swapped
    - The fewest swaps are asked
  steps:
    - Go to the hardest place that is open.
    - Find the nearest item that fits.
    - Move it there and count the steps.
    - Keep the order of the others.
  why: >-
    In each solution, some shelf that fits must come to the highest place. Suppose a solution takes a shelf B there, but a shelf A that fits too is nearer to the top. In the final order, B is above A, so these two have been swapped once. Now exchange A and B in the final order. Both of them fit at the highest place, so both of them fit at every place. This change needs no additional swaps. The two do not have to pass each other any more, and every shelf that is between them does not have to pass more shelves than before. So it is never worse to take the nearest one. After that, the highest place is done, and the same argument works for the next one.
ways:
  - name: Try all orders
    time: O(n! × n²)
    note: For about seven shelves. Good for testing.
  - name: Nearest shelf that fits
    time: O(n²)
    note: Search and move for each place. Simple and fast enough here.
  - name: Nearest shelf with a tree of smallest lengths
    time: O(n × log(n))
    note: A segment tree finds the first shelf that fits, and a Fenwick tree counts the shelves that are still above it. This is for much longer lists.
tips:
  - If the limits grow in one direction, begin at the strict end.
  - The number of swaps of neighbours that bring an item up is the number of items above it.
  - After you move one item up, all items in between go down by one. Their order does not change.
twists:
  - change: Any two shelves can be exchanged in one step, and not only neighbours.
    then: Then the order matters less. Think about places and shelves as rings of exchanges.
  - change: Each shelf has a weight, and a swap costs the product of both weights.
    then: The nearest shelf is not always the cheapest any more. Small tests show this quickly.
  - change: Only the answer yes or no is asked.
    then: Sort the lengths, and check if each one fits at its place.
practice:
  name: Minimum Swaps to Arrange a Binary Grid
  url: https://leetcode.com/problems/minimum-swaps-to-arrange-a-binary-grid/
bug:
  hints:
    - In the samples, the shelf that comes up is always the next one below.
    - Try the lengths 1, 2 and 0. The shelf with the length 0 must go up by two places. What is the order of the others after that?
  broken: 'lengths.splice(from, 1, ...lengths.splice(place, 1, lengths[from]))'
  fixed: 'lengths.splice(place, 0, ...lengths.splice(from, 1))'
  why: With swaps of neighbours, all shelves in between move down by one. The broken line exchanges two shelves that are far apart, so the order is wrong after that.
---
There are `n` shelves above each other under a sloping roof. The places have the numbers `1` to `n` from top to bottom. Because of the roof, the place `i` can only hold a shelf with a length of at most `i - 1`. So the highest place can only hold a shelf with the length `0`, which is just a narrow board.

Now the shelves are in some order, and maybe they do not fit. In one step, you can swap two shelves that are directly above each other. In between, shelves may stand where they do not fit.

What is the smallest number of swaps, so that all shelves fit in the end?

## Input

The first line has `n`. The second line has the `n` lengths of the shelves, from top to bottom.

## Output

Print the smallest number of swaps, or `-1` if it is impossible.

## Limits

- `1 ≤ n ≤ 2,000`
- each length is from `0` to `n`
