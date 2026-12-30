---
title: Hikes between the huts
level: medium
topic: trees
added: 2026-12-30T21:30:00+06:00
summary: Many groups hike from one hut to another on the only way there is. How many groups come past each hut?
time: 2
memory: 512
samples: 2
notes:
  - The first group walks 4, 2, 1, 3. The second one walks 4, 2, 5. So two groups come past the huts 2 and 4, and one group past each of the others.
  - The only group walks from hut 2 over hut 1 to hut 3.
hints:
  - If you walk each hike step by step, some huts are visited again and again. What would a hike look like if the huts stood in one straight line? There, two small notes are enough.
  - Look at the huts from hut 1 downwards. A hike goes up from its start, turns at one hut, and goes down to its end. Put a plus one at both ends. What happens if every hut adds up all notes from below?
  - Above the turning hut, the two plus ones must be gone, and the turning hut itself should count once. So put one minus one at the turning hut and another one at the hut above it.
quiz:
  options: [shortest-paths, union-find, dynamic-programming]
  tell: >-
    There is only one way between any two places, and many ways are added up. Marks at the ends and one sum over each branch replace all the walking.
thinking:
  limits: >-
    There are up to 100,000 huts and 100,000 hikes. If the huts stand in one long row, walking all hikes can take 10,000,000,000 steps.
  slow: >-
    For each hike, go up from both ends until they meet, and count each hut on the way. This is quick if the tree is flat.
  pattern: >-
    Neighbouring huts on a hike get the same change. So it is enough to write down where the change begins and where it ends, and to add everything up once at the end.
  build: >-
    Choose hut 1 as the top, and find for each hut the hut above it and its depth. For each hike, find the hut where the ways up from both ends meet. Add 1 at both ends, subtract 1 at the meeting hut and 1 at the hut above it. At the end, go through the huts from the deepest to the top, and add the value of each hut to the one above.
  corners: >-
    A hike can start and end at the same hut, and then only this hut counts. One end can lie above the other one, so the meeting hut is an end itself. The meeting hut can be hut 1, which has nothing above it, so use an extra place 0.
complexity:
  time: O((n + m) log n)
  space: O(n log n)
  why: Each hike needs about 2 × log n jumps to find the meeting hut. The final sums take one step for each hut.
method:
  name: Notes at the ends, sums from below
  spot:
    - Many ways through a tree are added up
    - The result is needed only at the end
    - Every place on a way gets the same change
  steps:
    - Choose a top and find the depth of each place.
    - Find the meeting place of both ends.
    - Write plus at the ends and minus at the turn and above it.
    - Add up all notes from the bottom to the top.
  why: >-
    After the final sums, the value of a hut is the sum of all notes in its branch, so at the hut and below it. Take one hike. For a hut on the way between an end and the meeting hut, the branch holds exactly one plus. At the meeting hut, it holds both plus notes and one minus, so 1. For all huts above, both minus notes are inside too, so the sum is 0. A hut that is not on the way and not above the meeting hut has none of the notes in its branch. So each hike counts exactly once at each of its huts, and hikes simply add up.
ways:
  - name: Walk each hike
    time: O(n × m)
    note: Good for testing and for flat trees.
  - name: Cut the tree into long chains
    time: O((n + m) log² n)
    note: Each hike becomes a few stretches. It also works if questions come between the hikes.
  - name: Notes at the ends
    time: O((n + m) log n)
    note: The shortest way if all hikes are known before.
tips:
  - "Learn the same trick on a straight line first: plus one where a stretch begins, minus one after its end, then a running sum."
  - Counting huts and counting paths between huts differ in one place. For paths, subtract 2 at the meeting hut and nothing above it.
  - Store the order in which you have visited the huts. Walking through it backwards gives you every hut after all huts below it.
twists:
  - change: Count the groups for each path between two huts.
    then: Give each path to its lower hut. Add 1 at both ends and subtract 2 at the meeting hut.
  - change: Each group has a size, and you want the number of people.
    then: Use the size of the group in place of 1.
  - change: Questions about single huts come between the hikes.
    then: Number the huts branch by branch, and keep the notes in a Fenwick tree. A question is then a sum over a stretch.
practice:
  name: Counting Paths
  url: https://cses.fi/problemset/task/1136
bug:
  hints:
    - In the samples, no group starts at a hut that lies above its goal.
    - The group walks from hut 1 to hut 2, and hut 2 is directly below. Where do both ends meet?
  broken: 'return up[0][a]'
  fixed: 'return a === b ? a : up[0][a]'
  why: If one end lies above the other one, both are the same hut after the first jumps, and this is already the meeting hut. The broken line goes one hut too far up, so the notes are put at the wrong places.
---
In the mountains, there are `n` huts with the numbers 1 to `n`. They are joined by `n - 1` paths. You can get from each hut to every other one, and there is only one way without turning back.

Today, `m` groups go for a hike. Each group starts at one hut and walks to another one on the only possible way. A group can also stay at its hut all day.

For each hut, count the groups that come past it. The huts where a group starts and ends count too.

## Input

The first line has `n` and `m`. Each of the next `n - 1` lines has two numbers, the huts at both ends of a path. Each of the next `m` lines has two numbers, the start and the end of a hike.

## Output

Print `n` numbers, how many groups come past each of the huts 1 to `n`.

## Limits

- `1 ≤ n, m ≤ 100,000`
