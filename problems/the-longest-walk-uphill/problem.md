---
title: The longest walk uphill
level: medium
topic: dynamic-programming
added: 2026-12-31T14:21:00+06:00
summary: Start on any field of a hilly map and always step to a higher neighbour. How long can a walk be?
time: 3
memory: 256
samples: 2
notes:
  - One of the longest walks is 3, 4, 5, 6, 7. The other one starts at the 1 in the middle and goes on with 4, 5, 6, 7.
  - Each walk with two fields is a longest one. These are 3 to 5, 3 to 4, and 1 to 4.
hints:
  - Can a walk ever come back to a field where it has already been?
  - No, since it only goes up. So the rest of a walk depends only on the field where you stand, and not on how you got there. For which fields do you know the rest at once?
  - The highest field has no way on. So go through the fields from high to low. The longest walk from a field is one more than the best one of its higher neighbours, and the number of such walks is the sum over the best neighbours.
quiz:
  options: [shortest-paths, backtracking, union-find]
  tell: >-
    Every step goes strictly up, so there are no circles. Then each field has one fixed best rest, which many walks share.
thinking:
  limits: >-
    There are up to 250,000 fields. The number of different walks can have hundreds of digits, so you cannot try them one by one. Each field has only four neighbours, so looking at each field once is cheap.
  slow: >-
    Start at each field and try all ways up. This works for tiny maps. On a map that rises evenly in two directions, the number of walks doubles with almost every step.
  pattern: >-
    Two walks that meet at the same field have the same ways to go on. So compute the best rest once for each field and use it again. It needs only higher fields, and this gives a good order for the work.
  build: >-
    Sort all fields by height, from high to low. For each field, look at the neighbours that are strictly higher. Take the largest length among them and add 1. The number of walks is the sum of the numbers of all neighbours with this largest length, or 1 if there is no higher neighbour. At the end, do the same over all fields.
  corners: >-
    A neighbour with the same height is not higher, so you cannot step on it. A field without a higher neighbour is a walk with one field. Keep the count as a remainder all the time. A frame of zeros around the map saves you from checking the border.
complexity:
  time: O(n × m log(n × m))
  space: O(n × m)
  why: Sorting the fields takes the most time. After that, each field looks at four neighbours.
method:
  name: Best rest for each place, from the top down
  spot:
    - Each step goes strictly up or strictly down
    - You can start and stop anywhere
    - The rest does not depend on how you came
  steps:
    - Find an order in which all next places are done first.
    - Take the best next place and add 1.
    - Add up the counts of all best next places.
    - Combine the results of all starts.
  why: >-
    A longest walk from a field is either the field alone, or it goes to a higher neighbour and then continues with a longest walk from there. If the rest was not a longest one, you could replace it and get a longer walk. All higher neighbours come earlier in the order, so their numbers are final when they are needed. Walks that go to different neighbours are different, and different rests give different walks, so the counts can be added. No walk is missed and none is counted twice.
ways:
  - name: Try all walks
    time: O(2^(n + m))
    note: Follows the story. Good for testing on tiny maps.
  - name: Recursion with notes
    time: O(n × m)
    note: Ask each field for its best rest, and note the answer. No sorting is needed, but the recursion can be 250,000 levels deep.
  - name: Fields sorted by height
    time: O(n × m log(n × m))
    note: A plain loop without recursion, so nothing can overflow.
tips:
  - If each step makes something strictly larger, there can be no circle. That is the sign that you can compute the results in a fixed order.
  - Count and length belong together. When you find a longer rest, start the count again from 0.
  - Put a frame around a grid. Then every real field has four neighbours, and the code has no special cases.
twists:
  - change: You may also step to a neighbour with the same height, but never twice on one field.
    then: Now a walk can wander around on a flat area, and the problem becomes very hard. The order by height does not help inside such an area.
  - change: You want the number of all walks, not only of the longest ones.
    then: Add the counts of all higher neighbours, and 1 for stopping right here.
  - change: Each step may go up by at most 10.
    then: Only the check for a neighbour changes. The order still works.
practice:
  name: Longest Increasing Path in a Matrix
  url: https://leetcode.com/problems/longest-increasing-path-in-a-matrix/
bug:
  hints:
    - In the samples, no two neighbours have the same height.
    - The map is a single row with 2, 2 and 2. Which steps are allowed?
  broken: 'if (heights[next] < heights[field]) continue'
  fixed: 'if (heights[next] <= heights[field]) continue'
  why: The broken line also allows steps to a neighbour with the same height. But each step must go up.
---
A hiking map is divided into `n` rows with `m` fields each, and each field has a height.

You can start on any field. From there, you can step to the field above, below, on the left or on the right, but only if it is higher than the field where you stand. You can stop at any time.

The length of a walk is the number of its fields. Which length can a walk have at most, and how many different walks have this length?

## Input

The first line has `n` and `m`. Each of the next `n` lines has the `m` heights of one row.

## Output

Print two numbers on one line, the largest length and the number of walks with this length. The second number can be huge, so print its remainder when you divide it by `1,000,000,007`.

## Limits

- `1 ≤ n, m`, and the map has at most `250,000` fields
- each height is from `1` to `1,000,000,000`
