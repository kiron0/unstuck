---
title: Marching in rows
level: medium
topic: queues
added: 2026-12-30T01:20:00+06:00
summary: Groups of a parade march in rows of the same width, with nobody left over. How many neighbours can do it?
time: 2
memory: 256
samples: 2
notes:
  - The groups 2 to 4 can all march in rows of 6. With the first or the last group, no width works for everybody.
  - A group with one person cannot fill a row of two or more.
hints:
  - Which widths work for a group of 12? And which ones work for the groups of 12 and 18 together? What do you have to know about a stretch of groups?
  - A stretch works if its greatest common divisor is larger than 1. If a stretch works, all shorter parts of it work as well. So two ends that only move to the right are enough. But what happens to the divisor when a group leaves on the left?
  - You cannot take a number out of a greatest common divisor. So keep the stretch as a queue in two parts. The new part only grows at its end. For the old part, save the divisor from each place up to the end of the part. If the old part is empty, turn the new part into an old one.
quiz:
  options: [graphs, tries, backtracking]
  tell: >-
    A stretch grows at the end and shrinks at the beginning. You need a result of all its items, and this result cannot be undone.
thinking:
  limits: >-
    There are up to 200,000 groups. All stretches together are 20 billion. The numbers have up to 13 digits, so splitting them into primes takes too long.
  slow: >-
    For each start, go to the right and keep the greatest common divisor, until it is 1.
  pattern: >-
    The stretch behaves like a queue. A sum could be repaired by subtracting, but a greatest common divisor cannot. A queue made of two parts never has to undo anything.
  build: >-
    Add each group to the new part, and keep the divisor of this part as one number. The divisor of the whole stretch is the common divisor of this number and the one saved at the beginning of the old part. While it is 1, remove the first group. If the old part is empty at this moment, go through the new part from right to left, save the divisor from each place to the end, and start an empty new part.
  corners: >-
    The common divisor of nothing should be 0, because then it changes nothing. A group with one person makes every stretch fail, also the one that has only this group. If several stretches have the same length, take the first one.
complexity:
  time: O(n log a)
  space: O(n)
  why: Each group enters the new part once, moves to the old part once and leaves once. Each step computes a greatest common divisor, and a is the largest number.
method:
  name: A queue in two parts
  spot:
    - A stretch moves to the right with both ends
    - You need a result of all items inside
    - An item cannot be taken out of this result
  steps:
    - Add new items to the new part, and keep one result for it.
    - For the old part, save the result from each place to its end.
    - Combine the two results to get the whole one.
    - If the old part is empty, turn the new part around.
  why: >-
    At each moment, the stretch is the rest of the old part, followed by the new part. The saved number at the first place of the old part covers exactly this rest, and the single number covers the new part. So both together give the divisor of the whole stretch. Removing the first group means moving one place to the right in the old part, where the right number is already waiting. A group is only removed if the stretch that begins there fails. With more groups at its end, it would fail as well, so no good stretch is missed.
ways:
  - name: From each start
    time: O(n² log a)
    note: Good for checking.
  - name: A table for doubled lengths
    time: O(n log n log a)
    note: Save the divisor for all stretches of length 1, 2, 4 and so on. Then any stretch is covered by two of them.
  - name: A short list of divisors
    time: O(n log a)
    note: For each end, there are at most about 40 different divisors over all starts. Keep them in a list.
  - name: A queue in two parts
    time: O(n log a)
    note: Works in the same way for any result that you can combine but not undo.
tips:
  - The same trick works for the largest value, for "and" and "or" of bits, and even for products of tables.
  - Write a small function for the common divisor, and test that gcd(0, x) is x.
  - Turning the new part looks expensive, but each group is turned only once in its life.
twists:
  - change: The numbers must only leave the same remainder, not be multiples.
    then: Take the differences of neighbours, and search for a stretch with a common divisor larger than 1 there. This is the task behind the link.
  - change: How many stretches work?
    then: For each end, add the length of the stretch that you have after shrinking.
  - change: The width must be at least w.
    then: Shrink the stretch while its greatest common divisor is smaller than w.
practice:
  name: Integers Have Friends
  url: https://codeforces.com/problemset/problem/1548/B
bug:
  hints:
    - In the samples, the first groups can all be forgotten at once.
    - The old part still has some groups in it. Does the new part alone know enough?
  broken: 'while (fresh === 1) {'
  fixed: 'while (gcd(first < middle ? saved[first] : 0, fresh) === 1) {'
  why: The broken line only looks at the new part of the queue. The groups in the old part are still in the stretch, and they may not fit to the new ones.
---
`n` groups walk one behind the other in a parade. Group `i` has `a[i]` people.

The leader wants a long part of the parade to look tidy. In this part, all groups march in rows, and all rows have the same width. The width must be at least 2, and in each group, all rows must be full. Nobody may be left over.

The groups in this part must be direct neighbours in the parade, and their order cannot be changed. What is the largest number of groups in such a part, and where does it begin?

## Input

The first line has `n`. The second line has the sizes `a[1]` to `a[n]`.

## Output

Print the largest number of groups and the number of the first group in this part. If there are several parts of this length, take the one that begins first. If not even one group can march like this, print only `0`.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ a[i] ≤ 1,000,000,000,000`
