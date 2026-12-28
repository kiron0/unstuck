---
title: Lamps on the road
level: medium
topic: binary-search
added: 2026-12-28T15:00:00+06:00
summary: Place k equal lamps so that every house has light. Find the smallest reach that works.
time: 2
memory: 256
samples: 2
notes:
  - One lamp covers houses 1 and 2. The other stands between 8 and 13 and needs a reach of 2.5, which rounds up to 3.
  - With one lamp per house, every lamp can stand at the door.
hints:
  - Finding the smallest reach directly is hard. Is it easier if someone tells you the reach and asks whether it is enough?
  - If a reach is enough, every larger reach is enough too. What does that tell you about the search?
  - Binary search on the reach. To check one, sort the houses, put a lamp so that it just covers the first dark house on its left edge, and skip every house it lights.
quiz:
  options: [greedy, two-pointers, dynamic-programming]
  tell: >-
    You want the smallest value that works, and checking one value is easy. If it works, every larger one works too. That is a binary search on the answer.
thinking:
  limits: >-
    Positions go up to a billion, so trying every reach is too slow. But a check that takes one pass over the houses can run about 30 times without trouble.
  slow: >-
    Try reach 0, 1, 2 and so on, and test each one. The answers look like no, no, no, yes, yes, yes. You are reading a sorted list from the start.
  pattern: >-
    "Find the smallest value that works", together with a yes or no that flips only once, means binary search on the answer. You no longer solve the problem. You only judge a guess.
  build: >-
    To judge a reach `r`, take the first dark house at `x`. Some lamp must light it, and the best one stands at `x + r` and lights everything up to `x + 2r`. Moving it left only wastes light. Count the lamps you need and compare with `k`.
  corners: >-
    A house at exactly `x + 2r` still has light, so a new lamp is needed only for a house strictly beyond it. The houses are not sorted in the input. Several houses can share a position, and the answer can be 0.
complexity:
  time: O(n log n + n log M)
  space: O(n)
  why: One sort, then about 30 checks of n houses. M is the largest position.
method:
  name: Guess the answer, then check
  spot:
    - You want the smallest value that works, or the largest
    - If a value works, every larger one works too
    - Checking one value is easy
  steps:
    - Write a function that says yes or no for one value.
    - Find a value that surely works, and one below which nothing needs to be tried.
    - Check the middle. On yes, keep the lower half with the middle. On no, keep the part above.
    - Stop when one value is left.
  why: >-
    The answers go no, no, no, yes, yes. The search always keeps the first yes inside its range, and the range gets smaller each time. And the check is right: the first dark house needs a lamp, and the lamp that reaches farthest to the right lights every house that any other choice would light.
ways:
  - name: Try every reach
    time: O(n × M)
    note: Only when positions are small.
  - name: A table over houses and lamps
    time: O(n × k) or more
    note: Correct, but far too large here.
  - name: Search and check
    time: O(n log n + n log M)
    note: About 30 checks.
tips:
  - Before you search, say why a larger value can never be worse. Without that, the search is wrong.
  - 'Learn one version of the loop and always use it. Here: `low = middle + 1` on no, `high = middle` on yes.'
  - Test the check on its own first. Nearly all mistakes are there, not in the search.
twists:
  - change: The largest smallest distance between lamps
    then: Guess the distance, and place each lamp as early as allowed.
  - change: The answer is a fraction
    then: Run a fixed number of rounds, such as 60, in place of comparing the ends.
  - change: Lamps can only stand at given places
    then: The check stays greedy. Take the farthest place that still lights the first dark house.
practice:
  name: Cellular Network
  url: https://codeforces.com/problemset/problem/702/C
  rating: 1500
bug:
  hints:
    - Try two houses at 0 and 2 with one lamp. A reach of 1 is enough.
    - Is a house at the very edge of the light dark or lit?
  broken: if (house >= lit) {
  fixed: if (house > lit) {
  why: The lamp also lights a house at exactly `x + 2r`. With `>=`, that house gets a second lamp, and the search ends with a reach that is too large.
---
A straight road has `n` houses at whole-number positions. The village can buy `k` lamps, all of the same kind. A lamp with reach `r` at point `p` lights everything from `p - r` to `p + r`, both ends included. A lamp can stand at any point of the road, not only at whole numbers.

A smaller reach is cheaper. Find the smallest whole number `r` for which `k` lamps can light every house.

## Input

The first line has `n` and `k`. The second line has the `n` positions, in any order.

## Output

Print the smallest reach.

## Limits

- `1 ≤ k ≤ n ≤ 200,000`
- Every position is between `0` and `1,000,000,000`
