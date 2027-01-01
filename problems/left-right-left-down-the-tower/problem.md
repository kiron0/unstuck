---
title: Left, right, left down the tower
level: medium
topic: trees
added: 2027-01-02T04:14:00+06:00
summary: Ladders go down to the left or to the right, and you must change the side each time. How far can you go?
time: 1
memory: 256
samples: 2
notes:
  - Go from platform 1 to the right to 3, then to the left to 5, and then to the right to 6. These are three ladders.
  - Two ladders go down from platform 1, but each of them ends on a platform without any way down. So you can only use one.
hints:
  - A walk can begin on any platform. Is it enough to know how long the best walk is that ends on a platform?
  - After a ladder to the left, the next one must go to the right. So what else do you need to know about the walk that ends on a platform?
  - Keep the number of ladders of the walk that ends on each platform, and the side of the last ladder. What is the new number if the next ladder goes to the other side? And what is it if it goes to the same side?
quiz:
  options: [dynamic-programming, graphs, stacks]
  tell: >-
    Each platform has at most one way in, and two ways out to the left and to the right. The result for a platform follows from the one directly above it.
thinking:
  limits: >-
    There are up to 200,000 platforms. If you start a new walk on each of them, a long tower takes about n × n steps. Each platform should be visited once.
  slow: >-
    Begin on each platform, once with a ladder to the left and once with a ladder to the right, and walk down as far as possible.
  pattern: >-
    Each platform is reached by exactly one ladder. So for each platform, there is only one longest walk that ends there, and it can be passed on to the next platforms.
  build: >-
    For each platform, keep two numbers. The first one is the length of the walk if the last ladder went to the left, and the second one if it went to the right. One of them is always 0. Go through the platforms from 1 to n. For a ladder to the left, the lower platform gets the second number of the upper one plus 1 as its first number. For a ladder to the right, it is the other way round. The answer is the largest number that comes up.
  corners: >-
    A walk may begin on any platform and not only at the top. If two ladders in a row go to the same side, a new walk begins with the second one, so its length is 1 and not 0. With only one platform, the answer is 0.
complexity:
  time: O(n)
  space: O(n)
  why: Each ladder is looked at once.
method:
  name: Pass the length down, with the last direction
  spot:
    - Ways go down in a tree
    - The next step depends on the last one
    - The start is free
  steps:
    - Decide what the next step has to know.
    - Keep one length for each last direction.
    - Pass it on from top to bottom.
    - Keep the largest value.
  why: >-
    Only one ladder leads to each platform below the first one. So a walk that ends there uses this ladder last. Suppose it goes to the left. If the ladder before it also went to the left, a walk cannot use both, so the longest walk has just this one ladder. If it went to the right, the longest walk is the longest one that ends above, plus this ladder. The number for a last ladder to the right is 0 in the first case, and it is the right length in the second case. So adding 1 to it is correct both times. Every walk ends somewhere, so the largest number is the answer.
ways:
  - name: Start everywhere
    time: O(n²)
    note: Follow both walks from each platform. For a tower that always changes the side, this takes very long.
  - name: From below to the top
    time: O(n)
    note: For each platform, compute how far you can go when you begin to the left and when you begin to the right. Just as good.
  - name: From top to bottom
    time: O(n)
    note: One loop is enough here, because the platforms above have smaller numbers.
tips:
  - If the next step depends on the last one, keep one number for each kind of last step.
  - If each parent has a smaller number than its children, a simple loop replaces a walk through the tree.
  - A way that breaks does not fall back to 0 if the last step can begin a new one.
twists:
  - change: At most two ladders in a row may go to the same side.
    then: Also keep how many of the last ladders went to this side.
  - change: The walk can go up first and then down.
    then: Compute how far you can go down from each platform for both sides, and join two of these ways at the top.
  - change: Each ladder has a length, and the sum should be as large as possible.
    then: Add the length in place of 1. Nothing else changes.
practice:
  name: Longest ZigZag Path in a Binary Tree
  url: https://leetcode.com/problems/longest-zigzag-path-in-a-binary-tree/
bug:
  hints:
    - In the samples, the longest way down also changes the side each time.
    - Try four platforms with three ladders that all go to the left. Only one of them can be used in a walk.
  broken: 'viaLeft[left] = Math.max(viaLeft[i], viaRight[i]) + 1'
  fixed: 'viaLeft[left] = viaRight[i] + 1'
  why: A ladder to the left can only follow a ladder to the right. The broken line also continues walks whose last ladder went to the left.
---
A climbing tower has `n` platforms. From each platform, at most two ladders go down. One of them goes to the left, and the other one goes to the right. Platform `1` is at the top, and exactly one ladder leads down to each other platform.

You begin on any platform that you like and climb down. But you must change the side each time. After a ladder to the left, you can only take a ladder to the right, and after a ladder to the right, only one to the left. The first ladder can go to any side.

How many ladders can you use at most?

## Input

The first line has `n`. Then `n` lines follow. The line for platform `i` has two numbers. The first one is the platform where the ladder to the left ends, and the second one is the platform where the ladder to the right ends. A `0` means that this ladder does not exist.

## Output

Print the largest number of ladders.

## Limits

- `1 ≤ n ≤ 200,000`
- each ladder leads to a platform with a larger number
