---
title: Warm huts
level: medium
topic: union-find
added: 2026-12-28T21:25:00+06:00
summary: Give mountain huts their own stove or a pipe from a warm hut. Keep all of them warm for the lowest price.
time: 2
memory: 256
samples: 2
notes:
  - Hut 2 gets a stove for 3. Pipes for 2 and 4 bring the heat to huts 1 and 3. Hut 4 is cheaper with its own stove for 5.
  - The only pipe costs more than either stove.
hints:
  - Suppose every hut had to be connected to every other one, and nobody had a stove. Do you know that problem?
  - A stove is an odd extra rule. Can you draw it as one more pipe, to a place that is always warm?
  - Add one hut that stands for the heat itself. A stove is a pipe from there. Now all huts must be connected, so take the cheapest pipes first and skip those that close a loop.
quiz:
  options: [shortest-paths, dynamic-programming, trees]
  tell: >-
    You connect everything at the lowest total price. Going through the prices from low to high and merging groups gives a minimum spanning tree.
thinking:
  limits: >-
    100,000 huts and 200,000 pipes. Sorting all prices is fine. Trying sets of stoves is hopeless.
  slow: >-
    Decide which huts get a stove, then find the cheapest pipes for the rest. There are `2^n` ways to choose the stoves, and most of them share nearly all their pipes.
  pattern: >-
    Two kinds of choices are hard to weigh against each other. So turn one kind into the other. With an extra hut that is always warm, a stove becomes a pipe like any other, and only one question is left: connect everything for the lowest price.
  build: >-
    Collect the stoves as pipes from hut `0`, and all real pipes. Sort them by price. Go through them and take a pipe when its two ends are in different groups, then merge the groups. Add up what you took.
  corners: >-
    When two groups merge, connect their leaders, not the two huts at the ends of the pipe. You never need to check whether every hut is warm, since each one can always have a stove.
complexity:
  time: O((n + m) log (n + m))
  space: O(n + m)
  why: Sorting takes the most time. Asking for a group is almost free.
method:
  name: One extra place for the special rule
  spot:
    - Everything must be connected for the lowest price
    - There is a second way to be served, with its own price
    - You may choose any set of connections
  steps:
    - Add one place that stands for the source.
    - Turn each special option into a normal connection to this place.
    - Sort all connections by price.
    - Take each one that joins two different groups, and add its price.
  why: >-
    A plan keeps every hut warm exactly when each one is connected to hut `0`. So the two questions are the same. And taking the cheapest connection between two groups is safe: any plan must leave this group somewhere, and swapping that connection for the cheapest one never costs more.
ways:
  - name: Try all sets of pipes
    time: O(2ᵐ × n)
    note: Up to about 15 pipes.
  - name: Grow from the heat with a heap
    time: O((n + m) log n)
    note: Start at hut `0`, and always take the cheapest pipe that leads outwards.
  - name: Sort and merge groups
    time: O((n + m) log (n + m))
    note: Short code with union-find.
tips:
  - Count the pipes that you take. With `n` huts and the extra one, it must be exactly `n`.
  - Sort positions or small lists by price, and give the sort a rule for numbers.
  - Test a map where every stove is cheaper than every pipe, and one where a single stove is enough.
twists:
  - change: At most `k` stoves
    then: Sorting is no longer enough. Search for an extra price on each stove that leads to `k` of them.
  - change: Some pipes are there already
    then: Merge their groups first, for free.
  - change: The most expensive pipe should be as cheap as possible
    then: The same plan is also the best one for this.
practice:
  name: Shichikuji and Power Grid
  url: https://codeforces.com/problemset/problem/1245/D
bug:
  hints:
    - The groups in the samples stay tiny. Join two groups with several huts each.
    - A hut moves to another group. What about its neighbours in the old group?
  broken: leader[a] = to
  fixed: leader[from] = to
  why: The broken line moves a single hut and leaves its old group behind. Those huts then look unconnected, and the code pays again to connect them.
---
A mountain club has `n` huts. Before winter, every hut must be warm. There are two ways to do that.

- Hut `i` gets its own stove for `s` coins.
- A pipe connects two huts. Heat flows through a pipe in both directions, and it can pass through any number of huts.

A hut is warm when it has a stove, or when pipes connect it to a hut that has one. Only `m` pipes are possible, each with its own price. Find the lowest total price.

## Input

The first line has `n` and `m`. The second line has the price of a stove for each hut. Each of the next `m` lines has `a`, `b` and `p`: a pipe between huts `a` and `b` costs `p`.

## Output

Print the lowest total price.

## Limits

- `2 ≤ n ≤ 100,000`
- `1 ≤ m ≤ 200,000`
- Every price is between `1` and `1,000,000,000`
- A pipe always connects two different huts
