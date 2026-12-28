---
title: Festival lights
level: medium
topic: two-pointers
added: 2026-12-28T15:00:00+06:00
summary: Find the shortest stretch of a street that shows every lantern colour at least once.
time: 2
memory: 256
samples: 2
notes:
  - The first three lanterns already show colours 1, 2 and 3. No two lanterns can show three colours.
  - Colour 3 is missing from the street, so no photo works.
hints:
  - Suppose you have a stretch with every colour. Does making it longer ever help?
  - Fix the right end of the stretch. As the right end moves right, the best left end never has to move back.
  - Keep a count for each colour in the stretch, and the number of colours present. While all `k` are present, note the length and drop the leftmost lantern.
quiz:
  options: [prefix-sums, binary-search, dynamic-programming]
  tell: >-
    You want the shortest stretch, and a longer stretch never loses a colour. When growing only helps and shrinking only hurts, move two ends forward.
thinking:
  limits: >-
    200,000 lanterns make 20 billion stretches. You need about one pass, so ask what one pass can carry along.
  slow: >-
    From every left end, walk right until all colours appear. Then the next left end starts the count again, although it shares almost every lantern with the one before.
  pattern: >-
    Longer stretches never lose a colour, and shorter ones never gain one. So as the right end moves right, the best left end never moves back. A rule that only goes one way is the sign for two pointers.
  build: >-
    Keep one count per colour, and one number for how many colours are present. Adding or dropping a lantern changes both in constant time. While all colours are present, note the length and drop the leftmost lantern.
  corners: >-
    One new lantern may allow several to go on the left, so shrinking is a loop and not a single check. If the colours never all appear, print `-1`.
complexity:
  time: O(n)
  space: O(k)
  why: Each lantern enters the stretch once and leaves it at most once.
practice:
  name: They Are Everywhere
  url: https://codeforces.com/problemset/problem/701/C
  rating: 1500
bug:
  hints:
    - Try `1 1 1 2` with two colours.
    - One new lantern can make more than one old lantern unnecessary.
  broken: if (present === k) {
  fixed: while (present === k) {
  why: With `if`, the left end moves at most one step for each new lantern. Repeated colours at the start then stay in the stretch, and the shortest stretch is missed.
---
For the festival, `n` lanterns hang in a row above the street. Each has one of `k` colours, numbered from `1` to `k`.

A photographer wants one photo of neighbouring lanterns that shows every colour at least once. A shorter stretch means a closer shot. Find the length of the shortest one.

## Input

The first line has `n` and `k`. The second line has the colour of each lantern, from left to right.

## Output

Print the length of the shortest stretch with all `k` colours, or `-1` if there is none.

## Limits

- `1 ≤ k ≤ n ≤ 200,000`
- Every colour is between `1` and `k`
