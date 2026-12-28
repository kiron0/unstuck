---
title: Lost courier
level: easy
topic: linked-lists
added: 2026-12-28T15:00:00+06:00
summary: Every house sends the courier to another house. Find out if the trip ever ends, and where it starts to repeat.
time: 2
memory: 256
samples: 3
notes:
  - The courier visits 1, 2, 3 and then 1 again. The loop has three houses.
  - After houses 1 and 2, the courier keeps walking between 3 and 4.
  - House 2 has no next address, so the trip ends there.
hints:
  - The easy way is to mark every house you visit. The first marked house you reach again is the answer. Can you do it while remembering only two houses?
  - Send two couriers from house 1. One takes one step at a time, the other takes two. If there is a loop, the fast one cannot get away.
  - When they meet, start a new courier at house 1 and move both one step at a time. They meet again at the first house of the loop.
quiz:
  options: [graphs, stacks, binary-search]
  tell: >-
    Every house has exactly one way out, like the next pointer in a linked list. Two walkers at different speeds find the loop.
thinking:
  limits: >-
    200,000 houses, so an array of visited marks would fit easily. The interesting limit is the last line: a fixed amount of extra memory.
  slow: >-
    Mark each house as you visit it, and stop at the first marked one. This is already fast. Keep it as your fallback, and use it to check the clever version.
  pattern: >-
    Each house has one way out. So the trip is a straight tail that either stops or runs into a circle. Inside a circle, a walker with speed 2 gains one house per step on a walker with speed 1, so they must meet.
  build: >-
    Say they meet after `s` slow steps. The fast walker took `2s`, so the extra `s` steps are whole laps. Now start a new walker at house 1 and move both one step at a time. They stay `s` steps apart, so they first meet at the entrance of the loop.
  corners: >-
    A house can point to itself, which makes a loop of length 1. House 1 can already be in the loop. Give house 0 a next address of 0, and the two-step move never reads outside the list.
complexity:
  time: O(n)
  space: O(1)
  why: Both walks take at most n steps, and you keep only a few house numbers besides the input.
method:
  name: A slow and a fast walker
  spot:
    - Every item has exactly one next item
    - You ask whether a walk repeats, and where
    - Extra memory is not allowed
  steps:
    - Send two walkers from the start, one with one step and one with two steps at a time.
    - If the fast one falls off the end, there is no loop.
    - If they meet, put a new walker at the start. Move both by one step until they meet. That is the entrance.
    - Walk once around to get the length.
  why: >-
    Inside the loop, the fast walker comes one house closer with each step, so it cannot jump over the slow one. At the meeting, the slow walker has made `s` steps, and `s` is a whole number of rounds. So a walker from the start and one that is `s` steps ahead are in the same place as soon as both are in the loop, and that is first the case at the entrance.
ways:
  - name: Mark each visited house
    time: O(n) time, O(n) memory
    note: The simple way. Use it when memory is no issue.
  - name: Slow and fast
    time: O(n) time, O(1) memory
    note: Two extra numbers.
  - name: Set a new marker after 1, 2, 4, 8 steps
    time: O(n) time, O(1) memory
    note: Finds the length directly, with fewer steps.
tips:
  - Move first and compare afterwards. Both start at the same house, so an early comparison stops at once.
  - Give the end a next address that points to itself. Then two steps never leave the list.
  - Test a loop of length one, a loop that contains the start, and a long tail with a tiny loop.
twists:
  - change: The middle of a list
    then: When the fast walker reaches the end, the slow one is in the middle.
  - change: One number in a list appears twice
    then: If all values are valid places, read them as next addresses. The entrance of the loop is the double.
  - change: Where is the courier after a billion billion steps?
    then: Find the tail and the loop, and take the remainder. Jumps that double work too.
practice:
  name: Linked List Cycle II
  url: https://leetcode.com/problems/linked-list-cycle-ii/
bug:
  hints:
    - The samples are kind. In each of them the two couriers happen to meet at the entrance.
    - After the meeting, where should the first walker start?
  broken: let first = slow
  fixed: let first = 1
  why: The meeting point is somewhere in the loop, not always at its entrance. The second phase works only when one walker starts again from house 1.
---
A courier has a parcel with no name on it. Each of the `n` houses on the route keeps a note with the number of the next house to try. A note with `0` means that the trip ends there.

The courier starts at house `1` and follows the notes. Decide whether the trip ends. If it doesn't, find the first house that the courier visits twice, and the number of houses in the loop.

## Input

The first line has `n`. The second line has `n` numbers. Number `i` is the note at house `i`.

## Output

Print `-1` if the trip ends. Otherwise, print the first house that is visited twice and the length of the loop.

## Limits

- `1 ≤ n ≤ 200,000`
- Every note is between `0` and `n`

Try to solve it with a fixed amount of extra memory.
