---
title: Two tour buses
level: medium
topic: greedy
added: 2026-12-31T15:22:00+06:00
summary: One bus goes to the coast, one to the hills. Who should take which bus, so that all tickets cost the least?
time: 2
memory: 256
samples: 2
notes:
  - The first two guests go to the coast for 10 + 20, and the other two go to the hills for 30 + 80.
  - The second guest has the same price for both tours, but for the first guest, the coast is much cheaper.
hints:
  - Send everybody to the hills first. What changes in the total if one guest moves to the other bus?
  - The total changes by the price for the coast minus the price for the hills. This number is different for each guest, but it does not depend on the others. So which k guests should move?
  - The ones with the smallest differences. Sort the guests by this difference, send the first k to the coast, and leave the rest.
quiz:
  options: [dynamic-programming, heaps, binary-search]
  tell: >-
    Each guest has two prices, but only their difference matters for the choice. The number of guests for each side is fixed, so the best differences win.
thinking:
  limits: >-
    There are up to 200,000 guests. A table with a row for each guest and a column for each number of seats has up to 40,000,000,000 cells. Sorting takes only a few million steps.
  slow: >-
    Go through the guests one by one, and keep the lowest total for each number of guests on the coast bus. This is a small dynamic program, and it works for a few thousand guests.
  pattern: >-
    Every plan pays the hills price for each guest, plus the difference for those who go to the coast. The first part is the same for all plans. So the task is only to choose the k smallest differences.
  build: >-
    Sort the guests by the coast price minus the hills price. Add up the coast price for the first k guests and the hills price for all others.
  corners: >-
    Differences can be negative, and that is fine. Guests with the same difference can be swapped without changing the total. The number k can be 0 or n, and then one bus stays empty. The total can be 200,000,000,000,000, which is too large for 32 bits.
complexity:
  time: O(n log n)
  space: O(n)
  why: Sorting takes the most time. After that, each guest is added once.
method:
  name: Sort by the price of switching
  spot:
    - Each item goes to one of two sides
    - The number of items on each side is fixed
    - Items do not influence each other
  steps:
    - Put all items on one side.
    - Compute what each switch would change.
    - Switch the items with the best changes.
  why: >-
    Suppose that in the best plan, guest A goes to the coast and guest B to the hills, but B has the smaller difference. Swap the two. The total changes by the difference of B minus the difference of A, which is below 0, so the new plan is cheaper, although both buses have as many guests as before. That cannot be, because the plan was the best one. So in each best plan, no guest on the coast bus has a larger difference than a guest on the other bus. All plans like this have the same total, and the sorted plan is one of them.
ways:
  - name: Table over guests and seats
    time: O(n × k)
    note: No idea needed, only care. Good for testing.
  - name: Sort by the difference
    time: O(n log n)
    note: Three lines of code.
  - name: Find the k smallest without sorting
    time: O(n)
    note: C++ has nth_element for this. It is faster, but it makes no difference for these limits.
tips:
  - When you choose between two options for each item, start with one option for all of them and look at what a change costs.
  - Do not sort by one of the two prices alone. A guest with a cheap coast ticket may have an even cheaper one for the hills.
  - To prove a greedy choice, take a plan that breaks the rule and swap two items. If it gets better, the rule is right.
twists:
  - change: There are three buses with a fixed number of seats each.
    then: Sort by the difference of the first two buses. Then find the best place to split, with a heap from each side for the guests of the third bus.
  - change: The number of guests on each bus is free.
    then: Then each guest simply takes the cheaper tour.
  - change: Some guests want to travel together.
    then: Groups of different sizes make this much harder. Use a table over the number of seats, with one step for each group.
practice:
  name: Two City Scheduling
  url: https://leetcode.com/problems/two-city-scheduling/
bug:
  hints:
    - In the samples, the guests with the cheapest coast tickets are also the right ones for the coast.
    - One guest has the prices 5 and 5, and the other one has 7 and 9. One of them has to go to the coast. Which one?
  broken: 'guests.sort(([a], [b]) => a - b)'
  fixed: 'guests.sort(([a, b], [c, d]) => a - b - (c - d))'
  why: The broken line looks only at the price for the coast. What counts is how much is saved compared with the hills.
---
A travel club has `n` guests and two buses. One bus goes to the coast, and it has exactly `k` seats. The other one goes to the hills with all other guests. No seat may stay empty.

The tickets are different for each guest, because some have vouchers and some need extra things. For each guest, you know the price of the tour to the coast and the price of the tour to the hills.

The club pays all tickets. Decide who goes where, so that the club pays as little as possible.

## Input

The first line has `n` and `k`. Each of the next `n` lines has two numbers for one guest, the price for the coast and the price for the hills.

## Output

Print the lowest total price.

## Limits

- `1 ≤ n ≤ 200,000`
- `0 ≤ k ≤ n`
- each price is from `1` to `1,000,000,000`
