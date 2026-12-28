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
practice:
  name: Books Exchange (hard version)
  url: https://codeforces.com/problemset/problem/1249/B2
  rating: 1300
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
