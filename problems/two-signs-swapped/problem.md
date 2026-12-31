---
title: Two signs swapped
level: medium
topic: trees
added: 2026-12-31T04:20:00+06:00
summary: Signs in a branching garden lead every visitor to a number. Two of them were swapped at night. Find the two.
time: 2
memory: 256
samples: 2
notes:
  - From left to right, the signs read 2, 5, 4, 7. With 4 and 5 swapped back, everything is sorted.
  - The entrance has the sign 1 and the place to its left has the sign 2.
hints:
  - If all signs are right, what do you get when you read them from the far left to the far right?
  - A sorted row, because everything to the left of a sign is smaller. Now two numbers in this row are swapped. Where does the row go down?
  - If the two are neighbours in the row, it goes down once. Otherwise, it goes down twice. In both cases, the wrong numbers are the larger one at the first step down and the smaller one at the last step down.
quiz:
  options: [stacks, binary-search, two-pointers]
  tell: >-
    The rule speaks about everything to the left and to the right of a point. In a branching structure, the right order of reading turns this into a simple sorted row.
thinking:
  limits: >-
    There are up to 200,000 places. Trying all pairs would be 20,000,000,000 swaps, and each one needs a check. One walk through the garden should be enough.
  slow: >-
    Swap each pair of signs and check the whole garden. This is only possible for about 60 places.
  pattern: >-
    Read the left part, then the sign itself, then the right part. In a correct garden, this gives all numbers in sorted order. So the task is really about a sorted row with two swapped numbers.
  build: >-
    Walk through the garden in this order and remember the number before. If the number before is larger than the current one, the row goes down here. At the first time, write down the number before. At every time, write down the current number. At the end, you have both wrong numbers.
  corners: >-
    If the swapped numbers are neighbours in the row, there is only one step down, and both numbers come from it. The garden can be one long path with 200,000 places. A function that calls itself could then run out of memory, so keep your own list of open places.
complexity:
  time: O(n)
  space: O(n)
  why: Each place is put on the list of open places once and taken off once.
method:
  name: Read a search tree in sorted order
  spot:
    - Smaller to the left and larger to the right
    - A question about the order of all values
    - Something small is wrong in this order
  steps:
    - Go left as far as possible and keep the open places.
    - Take the last open place and read it.
    - Go on with its right part.
    - Compare each value with the one before.
  why: >-
    In a correct garden, the row is strictly rising. Swap the numbers a and b with a smaller than b. Now b stands where a was, and a stands where b was. The number after b in the row is smaller than b, and the number before a is larger than a. Everything else is still in order. So the first step down starts at b, and the last step down ends at a. If they are neighbours, both steps are the same one.
ways:
  - name: Swap every pair and check
    time: O(n³)
    note: Only for very small gardens. Good for testing.
  - name: Read the row, sort a copy and compare
    time: O(n log n)
    note: The two places where both rows differ are the answer. Simple and safe.
  - name: Look for the steps down while reading
    time: O(n)
    note: Only the number before is needed, not the whole row.
tips:
  - For search trees, always think of the sorted row first. Many questions about them become questions about a list.
  - Learn the walk with your own list of open places by heart. It also lets you stop in the middle and go on later.
  - Test with neighbours and with far numbers. These are two different cases, although the code is the same.
twists:
  - change: Find the k-th smallest number.
    then: Read the row in the same way, and stop at the k-th place.
  - change: You may not use any extra memory besides a few variables.
    then: Set a link from the last place of the left part back to the current place, and remove it afterwards (Morris walk).
  - change: Three signs were moved around in a circle.
    then: Compare the row with its sorted copy. Up to three places differ, and they show what happened.
practice:
  name: Recover Binary Search Tree
  url: https://leetcode.com/problems/recover-binary-search-tree/
bug:
  hints:
    - In the samples, the two wrong numbers are next to each other in the sorted row.
    - Read the row 5, 2, 3, 4, 1. Where does it go down, and which of these places are important?
  broken: 'smaller ||= number'
  fixed: 'smaller = number'
  why: The broken line keeps the number from the first step down. If the row goes down twice, the smaller wrong number is at the second step, and it must replace the first one.
---
A garden has `n` places with signs. The entrance is at place 1. From each place, up to two paths lead deeper into the garden, one to the left and one to the right. No path leads back to a place that you can reach in another way.

Each sign has a number, and all numbers are different. The signs help visitors to find a number. At each place, all numbers in the part to the left are smaller than the number on the sign, and all numbers in the part to the right are larger.

Last night, someone swapped two signs. Now some visitors get lost. Which two numbers have to be swapped back?

## Input

The first line has `n`. The line after it is about place 1, the next one about place 2, and so on. Each line has the number on the sign now, the place where the left path leads, and the place where the right path leads. A `0` means that there is no such path.

## Output

Print the two numbers that were swapped, the smaller one first.

## Limits

- `2 ≤ n ≤ 200,000`
- each number is from `1` to `1,000,000,000`
