---
title: Points on the ski slopes
level: medium
topic: trees
added: 2026-12-31T11:20:00+06:00
summary: Each ski hut gives or takes points. How many ways down the mountain have exactly k points in total?
time: 2
memory: 512
samples: 2
notes:
  - The three ways are 2 to 4 (3 + 2), 3 alone (5) and 3 to 5 to 6 (5 + 4 - 4).
  - The way from 2 to 3 has 4 - 4 = 0 points.
hints:
  - Fix the hut where a way ends. All possible starts are on one line, from this hut up to the top. How would you count the good starts on such a line?
  - Write down the total from the top to each hut. A way from one hut down to another is the difference of two such totals. So you look for an earlier total that is exactly k smaller.
  - Keep a map with the totals of all huts above you, and how often each appears. When you go back up, take the total of the hut out again.
quiz:
  options: [prefix-sums, hashing, dynamic-programming]
  tell: >-
    Every way goes down from a hut to one below it. So for each hut, only the huts above it matter, and a walk through the branches has exactly these at hand.
thinking:
  limits: >-
    There are up to 200,000 huts, and they can form one long line. Starting at each hut and walking up takes up to 20,000,000,000 steps.
  slow: >-
    For each hut, walk up to the top, add the points on the way, and count how often the sum is k. This is fine if the mountain is not deep.
  pattern: >-
    On a single line, this is a well-known question about stretches with an exact sum, solved with running totals and a map. In a tree, each way from the top to a hut is such a line. Neighbouring lines share their upper part, so one map can serve all of them, if you clean up behind you.
  build: >-
    Walk through the tree in depth. The map begins with one entry, the total 0 for "nothing yet". When you enter a hut, add its points to the total from above. Look up how often the total minus k is in the map, and add this to the answer. Then add the new total to the map and visit the huts below. When all of them are done, take the total out of the map.
  corners: >-
    A way can be a single hut. A way can begin at the top, and this is what the entry 0 is for. Points can be negative, so the sum can reach k more than once, and you cannot stop early. If k is 0, look up before you add the new total, or each hut finds itself. The line of huts can be long, so use your own stack in place of a function that calls itself.
complexity:
  time: O(n)
  space: O(n)
  why: Each hut is entered once and left once, and each time, there are one or two looks into the map.
method:
  name: Running totals with a map that is cleaned up
  spot:
    - Ways that only go down in a tree
    - An exact sum, with negative values
    - A question that you know from a single line
  steps:
    - Keep the total from the top.
    - Count earlier totals that are k smaller.
    - Add the total and go down.
    - Take it out when you leave.
  why: >-
    When you enter a hut, the map holds the totals of exactly those huts that are above it, and the 0 for the start. All others have been taken out when the walk left them, or have not been visited yet. A way that ends here and begins after some hut above has a sum of the current total minus the total of this hut. So the number of entries with the total minus k is the number of good ways that end here. Each way has exactly one end, so the sum over all huts counts each way once.
ways:
  - name: Walk up from each hut
    time: O(n × depth)
    note: No map. Fast if the tree is flat, and good for testing.
  - name: Counts of sums for each hut
    time: O(n × depth)
    note: Pass a list of all sums that end at the hut above down to each hut. Easy to understand, but the lists get long.
  - name: One map with entries that are removed
    time: O(n)
    note: One walk, and each hut costs only a few steps.
tips:
  - First solve the question for a single line. Then ask what a walk in depth has to undo when it goes back up.
  - Every "add" on the way down needs a "remove" on the way back. Write both lines at the same time.
  - A difference of two totals can be used only for ways that go straight down. For ways with a bend, you need the meeting place of both parts.
twists:
  - change: You want the longest way with exactly k points.
    then: Store for each total the highest hut where it appears, and do not replace it. Take it out when you leave this hut.
  - change: Ways may go up first and then down.
    then: Now a way has a highest hut in its middle. Split the tree at its centre again and again (centroid decomposition).
  - change: You want the ways with at least k points.
    then: A map is not enough, because you must count all totals up to a limit. Use a Fenwick tree over the sorted totals, with the same cleaning up.
practice:
  name: Path Sum III
  url: https://leetcode.com/problems/path-sum-iii/
bug:
  hints:
    - In the samples, no way that starts at the top has exactly k points.
    - There is only one hut with 7 points, and k is 7. Which total has to be in the map before the first hut?
  broken: 'const seen = new Map<number, number>()'
  fixed: 'const seen = new Map<number, number>([[0, 1]])'
  why: A way that begins at the top is the total of its last hut minus nothing. Without the entry for 0, all these ways are missing.
---
A ski area has `n` huts. Hut 1 is at the top of the mountain. Each other hut can be reached by exactly one slope, which comes from a hut above it. From one hut, several slopes can lead further down.

This week there is a game. Each hut gives you some points when you come by, or takes some away. You begin at a hut of your choice, ski down as far as you like, and stop at a hut. The huts where you begin and stop count too, and it is fine to begin and stop at the same hut.

How many different ways have exactly `k` points in total? You can only ski down, never up.

## Input

The first line has `n` and `k`. The second line has the points of the `n` huts. A negative number means that the hut takes points away. The third line has one number for each of the huts 2 to `n`, the hut from which its slope comes. If `n` is 1, this line is missing.

## Output

Print the number of ways with exactly `k` points.

## Limits

- `1 ≤ n ≤ 200,000`
- the points of each hut and `k` are from `-1,000,000,000` to `1,000,000,000`
