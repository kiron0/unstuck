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
method:
  name: Remember only what matters
  spot:
    - A yes or no at each step
    - A rule about the last few steps
    - The number of plans explodes
  steps:
    - Ask what the next decision needs to know about the past. Give each case a name.
    - Write the best total for each case. Before the first night, all of them are `0`.
    - For each night, say from which old cases every new case can come.
    - At the end, take the best of all cases.
  why: >-
    Two plans in the same case after the same night have the same options from then on. So the one with fewer tips can be thrown away for good. The rules list each way into a case, so the best plan is never lost.
ways:
  - name: Try every plan
    time: O(2ⁿ)
    note: Up to about 25 nights.
  - name: A search that remembers night and case
    time: O(n)
    note: Easy to write, but deep recursion.
  - name: Three running numbers
    time: O(n)
    note: No extra memory.
tips:
  - Say the meaning of each number as a full sentence. "The best total so far when I rest tonight."
  - Compute all new values from the old ones. If you overwrite one too early, a night is used twice.
  - 'Try the smallest inputs by hand: one night, two nights, and only zeros.'
twists:
  - change: At most `k` nights in a row
    then: Use `k + 1` cases, or running totals with a window for the maximum.
  - change: The nights form a circle
    then: Solve it for each case of the first night, and check that the end fits.
  - change: You must know which nights
    then: Store for each night and case where it came from, and walk back.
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
