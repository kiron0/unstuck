---
title: A drop for both seas
level: medium
topic: graphs
added: 2026-12-31T01:30:00+06:00
summary: Rain runs down an island to the north sea or to the south sea. From which fields can it reach both of them?
time: 1
memory: 256
samples: 2
notes:
  - The corners with the heights 5 and 4 touch both seas. From 6, water runs over 1 to the north sea and over 3 to the south sea. The field with 9 touches the south sea, and its water also runs over 6 and 1 to the north sea. From all other fields, only one sea can be reached.
  - The only field touches both seas.
hints:
  - You could follow the water from each field. Why does this do the same work again and again?
  - Turn the question around. Which fields send water to the north sea? Begin at the coast and think about which way you have to walk.
  - Walk uphill from all coast fields of one sea at the same time, and mark what you reach. Do the same for the other sea. The fields with both marks are the answer.
quiz:
  options: [dynamic-programming, union-find, heaps]
  tell: >-
    Fields are joined with their neighbours, and you ask what can reach a border. A search that starts at the border answers this for all fields at once.
thinking:
  limits: >-
    There are up to 500 × 500 = 250,000 fields. If you start a search at each one, and each visits up to 250,000 fields, this makes over 60,000,000,000 steps. Two searches in total are easily fast enough.
  slow: >-
    From each field, follow the water to all neighbours that are not higher, and note which seas it reaches. This works for islands with about 1,000 fields.
  pattern: >-
    If water runs from a field to the sea, you can walk the same way backwards from the sea, and then it never goes down. So one search from the coast finds all fields for this sea.
  build: >-
    Put all fields of the upper row and the left column on a list. Take one after another and look at its neighbours. A neighbour that is not lower and has no mark gets a mark and goes on the list. Do it again for the lower row and the right column with a second set of marks. At the end, go over all fields and count those with both marks.
  corners: >-
    Water also runs to fields of the same height, so equal heights must be allowed. The upper right and the lower left corner touch both seas, so there is always at least one such field. An island can have only one row or one column.
complexity:
  time: O(n × m)
  space: O(n × m)
  why: Each search puts each field on the list at most once and looks at four neighbours.
method:
  name: Search backwards from the goal
  spot:
    - Many starts and few goals
    - You only need to know whether a goal can be reached
    - Each step can be turned around
  steps:
    - Put all goal fields on a list.
    - Turn around the rule for one step.
    - Mark everything that can be reached.
    - Repeat for each goal and compare the marks.
  why: >-
    Suppose that water runs from a field over some others to a coast field. Each step goes to a height that is equal or lower. Read from the coast, each step goes to a height that is equal or higher, so the search takes all of these steps and marks the field. The other way round, if the search marks a field, its way back to the coast never goes up, so water can take it. So the marks of a sea show exactly the fields that send water to it, and a field with both marks reaches both seas.
ways:
  - name: Follow the water from each field
    time: O((n × m)²)
    note: Good for testing on small islands.
  - name: Function that calls itself from the coast
    time: O(n × m)
    note: Short, but the calls can become very deep on a long snake of fields.
  - name: List of fields from the coast
    time: O(n × m)
    note: No deep calls, and all coast fields start together.
tips:
  - If many starts share few goals, search from the goals. This one idea turns many slow solutions into fast ones.
  - When you turn a search around, turn every comparison around too. Lower or equal becomes higher or equal.
  - You can start a search with many fields on the list. It works as if one extra field were joined to all of them.
twists:
  - change: Water only runs to fields that are really lower.
    then: Change the comparison in the backward search to higher, without equal.
  - change: For each field, how many steps does the water need at least to reach a sea?
    then: The list visits the fields in order of their distance, so store the number of steps with each mark.
  - change: You can lower one field. How many fields can then reach both seas?
    then: Try the change only at fields near a border between marks, because the rest stays the same.
practice:
  name: Pacific Atlantic Water Flow
  url: https://leetcode.com/problems/pacific-atlantic-water-flow/
bug:
  hints:
    - In the samples, no two neighbours have the same height.
    - What happens to water on a flat field in the middle of the island?
  broken: 'if (marks[next] || heights[next] <= heights[field]) continue'
  fixed: 'if (marks[next] || heights[next] < heights[field]) continue'
  why: The broken line only walks to neighbours that are really higher. But water also runs over flat ground. So all fields that need a step with equal heights are missing.
---
An island is drawn on a map with `n` rows and `m` columns. Each field has a height. The north sea touches the upper row and the left column. The south sea touches the lower row and the right column.

When it rains, water runs from a field to each of its neighbours above, below, left and right that is not higher. From a field that touches a sea, it also runs into this sea.

Count the fields from which water can reach both seas. What is the smallest height of such a field?

## Input

The first line has `n` and `m`. Each of the next `n` lines has `m` numbers, the heights of the fields in one row.

## Output

Print the number of fields from which water can reach both seas, and the smallest height of one of them.

## Limits

- `1 ≤ n, m ≤ 500`
- each height is from `0` to `1,000,000,000`
