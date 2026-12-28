---
title: Helper shifts
level: medium
topic: matching
added: 2026-12-28T21:54:00+06:00
summary: Every festival helper only wants certain shifts, and the shifts have few places. Give a shift to as many as possible.
time: 2
memory: 256
samples: 2
notes:
  - Helper 1 takes shift 2, so that shift 1 is free for helper 2, who wants nothing else. Helper 3 then has no place left.
  - Shift 1 has room for both helpers.
hints:
  - Give each helper the first free shift they like. When does this simple plan go wrong?
  - A helper finds only full shifts. That does not have to be the end. Perhaps someone in one of these shifts could do another one.
  - Ask each person in the full shift to move, and let them do the same in turn. If the chain ends at a free place, everyone moves one step, and the new helper gets in.
quiz:
  options: [greedy, backtracking, shortest-paths]
  tell: >-
    Two groups, and a list of who may be paired with whom. You want as many pairs as possible, and an early choice may have to be changed later. That is a matching, and it grows along chains of moves.
thinking:
  limits: >-
    500 helpers, 500 shifts and 5,000 wishes. Helpers times wishes is only 2.5 million. So one search through all wishes for each helper is fine.
  slow: >-
    Try every choice for every helper. With only two wishes each, 500 helpers already have `2^500` plans.
  pattern: >-
    You never have to throw a plan away. Start with any plan and improve it. If a better plan exists, there is a chain: someone new takes a place, the person there moves on, and so on until a free place. If no chain exists, the plan is already the best.
  build: >-
    Take the helpers one by one. For each shift they like, take a free place if there is one. If the shift is full, ask each person in it to find another shift in the same way. If someone can move, take their place. Count everyone who gets in.
  corners: >-
    Look at each shift only once in a chain, or the search runs in circles. Forget these marks before the next helper. A person who already has a shift never loses it, they only move.
complexity:
  time: O(n × k)
  space: O(n + m + k)
  why: The search for one helper looks at every wish at most once.
practice:
  name: School Dance
  url: https://cses.fi/problemset/task/1696
bug:
  hints:
    - In the samples, a shift with several places never gets a second person who has nowhere else to go. Try that.
    - A shift has room for three and one person is in it. Does anyone have to move?
  broken: if (!group.length) {
  fixed: if (group.length < room[shift]) {
  why: The broken line treats a shift as full as soon as one person is in it. Others only get in by pushing that person out, so most of the places stay empty.
---
A festival has `n` helpers and `m` shifts. Shift `i` has room for `r` helpers. Each helper has said which shifts they would like, and nobody works more than one shift.

Hand out the shifts so that as many helpers as possible get one they like.

## Input

The first line has `n`, `m` and `k`. The second line has the room in each shift. Each of the next `k` lines has `a` and `b`: helper `a` would like shift `b`.

## Output

Print the highest number of helpers who get a shift.

## Limits

- `1 ≤ n, m ≤ 500`
- `1 ≤ k ≤ 5,000`
- Every shift has room for `1` to `500` helpers
