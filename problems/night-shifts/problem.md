---
title: Night shifts
level: medium
topic: dynamic-programming
added: 2026-12-28T15:00:00+06:00
summary: Pick nights to work for the most tips, but never three nights in a row.
time: 2
memory: 256
samples: 2
notes:
  - Work the first two nights and the last two. Only the night with 1 is free.
  - Work nights 2 and 3. Any plan with a third night has to give up one of the nines.
hints:
  - Stand at the end of some night. What is the least you need to know about the past to decide about tomorrow?
  - Only the number of nights worked in a row matters, and it is 0, 1 or 2. That gives three numbers per night.
  - Write `rest`, `one` and `two` for the best total that ends in each case. Tomorrow's three values follow from today's.
quiz:
  options: [greedy, two-pointers, prefix-sums]
  tell: >-
    Each night is a choice, and the choice depends only on a small fact about the last nights. A best value for every small fact is dynamic programming.
thinking:
  limits: >-
    200,000 nights, and every plan is a yes or no for each night. The number of plans is far beyond counting, so many plans have to share their work.
  slow: >-
    Write the recursion: at night `i`, work or rest. Two plans that arrive at the same night with the same number of nights in a row have the same future. The recursion solves that future again for each of them.
  pattern: >-
    When the future depends only on a small summary of the past, keep the best result for each summary. That summary is the state. Here it is 0, 1 or 2 nights in a row.
  build: >-
    To rest tonight, come from any of the three states. To work a first night, come from `rest` and add the tip. To work a second night, come from `one` and add the tip. Three numbers are enough, because each night looks back only one step.
  corners: >-
    All three new values must come from the old ones, so update them together. With one or two nights there is no limit to break. The best plan may end in any state, so take the largest at the end.
complexity:
  time: O(n)
  space: O(1)
  why: Three updates per night, and only the last three values are kept.
practice:
  name: Boredom
  url: https://codeforces.com/problemset/problem/455/A
bug:
  hints:
    - Try the tips `5 5 1 5 1 5 5`.
    - Must you work two nights before you are allowed to rest?
  broken: "Math.max(rest, two),"
  fixed: "Math.max(rest, one, two),"
  why: You can rest after a single night too. Without `one`, the plan that works, rests and works again is never considered.
---
A student plays music at a tea house and knows the tips for each of the next `n` nights. Working three nights in a row is too much, so after any two nights in a row there must be a night off.

Choose the nights to work so that the total is as large as possible.

## Input

The first line has `n`. The second line has the tips for each night, in order.

## Output

Print the largest total.

## Limits

- `1 ≤ n ≤ 200,000`
- Every tip is between `0` and `10,000`
