---
title: Tea stall rush
level: easy
topic: prefix-sums
added: 2026-12-28T15:00:00+06:00
summary: Guests come and go all day. Find the first minute when the stall is fullest.
time: 2
memory: 256
samples: 2
notes:
  - Only minutes 4 and 5 have all three guests. Minute 4 comes first.
  - The two guests never meet, so the first minute with one guest wins.
hints:
  - Counting every guest in every minute repeats a lot of work. What changes between one minute and the next?
  - The number of guests changes only when someone arrives or leaves. That is two events per guest, however long they stay.
  - Keep an array of changes. Add 1 at the arrival minute and subtract 1 at the minute **after** the guest leaves. A running total then gives the crowd at every minute.
quiz:
  options: [binary-search, stacks, greedy]
  tell: >-
    Many ranges are added first and the question comes once at the end. Store where each range starts and stops, then sum up.
thinking:
  limits: >-
    200,000 guests and 1,000,000 minutes. A guest who stays all day covers a million minutes, so each guest must cost a small fixed amount, however long the visit.
  slow: >-
    For every guest, add 1 to every minute of the visit. It is correct, but it can take 200 billion steps. The waste is easy to see: neighbouring minutes get almost the same updates.
  pattern: >-
    The crowd at minute `t` is nearly the same as at `t - 1`. When neighbouring answers are nearly equal, store the change and not the answer.
  build: >-
    A visit from `l` to `r` is one more guest from `l`, and one fewer from `r + 1`. Record all the changes first, then sweep left to right once. This works because every update comes before the only question.
  corners: >-
    A guest who stays until closing time writes to `T + 1`, so the array needs one extra cell. For a tie, replace the best only when the new count is strictly larger. That keeps the earliest minute.
complexity:
  time: O(n + T)
  space: O(T)
  why: Two updates per guest and one sweep over the day.
method:
  name: Store the changes
  spot:
    - Many ranges are added
    - All of them are known before the first question
    - You want the value at each place, or the highest one
  steps:
    - Make a list with one place more than you need, all `0`.
    - For a range from `l` to `r`, add `1` at `l` and subtract `1` at `r + 1`.
    - Go through the list once and add up. The running total is the value at each place.
  why: >-
    The running total at `t` contains every start up to `t`, and every end before `t`. So a guest counts exactly from `l` to `r`. Adding is allowed in any order, so all guests can be entered at once.
ways:
  - name: Fill in every minute
    time: O(n × T)
    note: Only for short visits.
  - name: Sort arrivals and departures
    time: O(n log n)
    note: Independent of the length of the day.
  - name: Store the changes
    time: O(n + T)
    note: Best when the places fit into a list.
tips:
  - Say clearly whether the end belongs to the range. That decides between `r` and `r + 1`.
  - Replace the best only when the new value is larger. Then the earliest place wins by itself.
  - Test a visit of one minute, and a visit that lasts all day.
twists:
  - change: Times go up to a billion
    then: Sort the events. At the same minute, let arrivals go first when the end still counts.
  - change: Questions come between the visits
    then: Use a Fenwick tree over the changes.
  - change: Rectangles on a grid
    then: The same trick at four corners. Then add up along the rows and along the columns.
practice:
  name: Restaurant Customers
  url: https://cses.fi/problemset/task/1619
bug:
  hints:
    - Try one guest who stays for a single minute.
    - In which minute does the code think a guest has gone?
  broken: change[data[3 + 2 * i]]--
  fixed: change[data[3 + 2 * i] + 1]--
  why: Guests stay until the end of minute `r`. Subtracting at `r` sends them home one minute early, so a one-minute visit disappears.
---
A tea stall by the campus gate is open for `T` minutes, numbered from `1` to `T`. Today `n` guests stopped by. Guest `i` sat down at minute `l` and stayed until the end of minute `r`, so they were there in both of those minutes and in every minute between them.

Find the minute with the most guests. If several minutes tie, choose the earliest.

## Input

The first line has `n` and `T`. Each of the next `n` lines has `l` and `r` for one guest.

## Output

Print the minute and the number of guests in that minute.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ T ≤ 1,000,000`
- `1 ≤ l ≤ r ≤ T`
