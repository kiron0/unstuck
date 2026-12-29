---
title: Sun ferry
level: medium
topic: greedy
added: 2026-12-29T02:19:00+06:00
summary: A ferry with an empty battery wants to go once around an island. Find the first harbour where it can start.
time: 2
memory: 256
samples: 2
notes:
  - From harbour 3 the battery goes to 6, then 4, then 3, and at the end 1 is left. From harbour 1 and from harbour 2, the first leg already needs more than there is.
  - All harbours together give 7, but the lap needs 8.
hints:
  - Try harbour 1. The battery runs out somewhere on the way. Could harbour 2 have been a better start for reaching the same place?
  - On the way to harbour 2, the battery was never below zero. So the ferry came to harbour 2 with something left, or with exactly nothing. Starting there with an empty battery cannot be better.
  - So when the battery runs out before some harbour, no harbour on the way so far can be a start. Continue with the next one. One pass is enough.
quiz:
  options: [prefix-sums, queues, binary-search]
  tell: >-
    One failed try rules out many starts at once. Whenever a failure tells you that a whole group of choices is useless, you can move on without looking back.
thinking:
  limits: >-
    200,000 harbours. To try each start with a full lap takes up to 40 billion steps. You have time for a few passes.
  slow: >-
    For each harbour, go around the island until the battery runs out. The next start travels through almost the same legs again.
  pattern: >-
    Suppose the ferry starts at `s` and fails on the leg after harbour `f`. It came to every harbour between them with at least zero in the battery. If it had started at one of those, it would have had the same or less, so it would also fail at `f`, or before. All of them are out with a single failure.
  build: >-
    Keep the start, the battery since this start, and the total over all legs. Add what a harbour gives and subtract what its leg needs. If the battery is below zero, the next harbour becomes the start and the battery is empty again. After one pass, the total tells you whether a lap is possible at all.
  corners: >-
    The battery may be exactly zero, and that is still fine. If the total is below zero, there is no answer, no matter what the start says. With one harbour, the lap has a single leg. The values add up to 2 × 10^14.
complexity:
  time: O(n)
  space: O(1)
  why: One pass with three numbers. Only the input itself needs more memory.
method:
  name: One failure rules out a whole group
  spot:
    - You look for a start on a line or on a ring
    - Each try runs until it fails
    - What you have collected can never hurt
  steps:
    - Start at the first place, and add up as you go.
    - When the sum fails, drop every start up to here, and go on with the next place.
    - Also keep the total of everything.
    - At the end, the total decides whether the last start is an answer.
  why: >-
    Every start before the final one was ruled out by a failure. The final start `s` reaches the end of the list. Each dropped part has a sum below zero. If the ferry could not finish from `s`, it would fail inside one of the dropped parts. But the lowest point in each part is its end, and after all parts together the battery still holds the total, which is not below zero. So it never fails.
ways:
  - name: A full lap from each harbour
    time: O(n²)
    note: Fine up to about 10,000 harbours.
  - name: Look for the lowest point
    time: O(n)
    note: Add up the whole lap from harbour 1. Start right after the place where the sum is lowest.
  - name: Two ends that move
    time: O(n)
    note: Go forward while there is charge, and move the start backwards when there is not.
  - name: Drop failed groups
    time: O(n)
    note: One pass and three numbers.
tips:
  - Turn two lists into one. Only the difference between gain and need matters.
  - Always ask what a failure tells you about the other choices. Many greedy solutions begin there.
  - Test a lap where the battery is exactly zero again and again.
twists:
  - change: How many harbours can be a start?
    then: Write down the running totals for two laps. A start works if no total within the next `n` legs is lower than the one before it. A queue finds these minimums.
  - change: The ferry may also go the other way round
    then: Turn the list around, move the legs by one place, and solve it again.
  - change: The battery can hold only a limited charge
    then: Now more charge does not always help, so the argument breaks. Work out from the end how much each harbour needs to have.
practice:
  name: Gas Station
  url: https://leetcode.com/problems/gas-station/
bug:
  hints:
    - In the samples, the battery is never exactly zero after a leg.
    - When is a start really lost? Look at the comparison.
  broken: if (charge <= 0) {
  fixed: if (charge < 0) {
  why: With exactly zero, the ferry has reached the next harbour and can charge there. The broken line drops a start that works.
---
A small ferry runs on sunlight. It goes around an island with `n` harbours, in the order `1`, `2`, up to `n`, and from harbour `n` back to harbour `1`.

At each harbour the ferry stops once and charges its battery. The charge depends on the harbour. The leg to the next harbour uses up some charge. The battery can hold any amount, and it is empty before the first harbour.

The ferry wants to make one full lap, back to the harbour where it started. It also charges at the first harbour. Find the harbour with the smallest number from which this is possible.

## Input

The first line has `n`. The second line has the charge at each harbour. The third line has the charge that is needed for the leg from each harbour to the next one.

## Output

Print the number of the harbour, or `-1` if no harbour works.

## Limits

- `1 ≤ n ≤ 200,000`
- All other numbers are between `0` and `1,000,000,000`
