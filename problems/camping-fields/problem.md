---
title: Camping fields
level: medium
topic: segment-trees
added: 2026-12-29T06:18:00+06:00
summary: Groups arrive at a campsite and take the first field with enough room. Later they leave again. Say where each one goes.
time: 2
memory: 256
samples: 2
notes:
  - The first group takes 3 places on field 2, so 2 are left there. The next group needs 4 places and finds them on field 3. Then the first group leaves, so the next one fits on field 2. The last group has one tent and stays on field 1.
  - No field has room for the first group, so it drives on. The second one gets a place.
hints:
  - For one group, you look for the first field with at least g free places. If you know the largest number of free places in the first half of the fields, which half can you skip?
  - If the largest number in the first half is at least g, the field is there. If not, it is in the second half. Go on in the same way with half of this half.
  - A segment tree stores the largest number for each of these halves. So walk down from the top to a single field. When the number of a field changes, repair the largest numbers on the way up.
quiz:
  options: [greedy, stacks, two-pointers]
  tell: >-
    The numbers change all the time, and each question asks for the first place with a large enough value. A tree with the largest value of each part finds it, and it is easy to update.
thinking:
  limits: >-
    200,000 fields and 200,000 events. Going through the fields from the start takes up to 40 billion steps, but about 18 steps for each event are fine.
  slow: >-
    For each group, start at field 1 and go on until there is enough room. When the first fields are full, you look at the same full fields for every new group.
  pattern: >-
    To skip many fields at once, you must be sure that none of them has enough room. The largest number of free places in a part tells you exactly this. With parts of the sizes 1, 2, 4, 8 and so on, you can always choose between two halves until one field is left.
  build: >-
    Build a tree in which each node has the larger value of its two children. If the value at the top is smaller than the group, print 0. If not, go down. Take the left child if its value is large enough, and the right one if not. At the field, subtract the group and update all nodes above it. Remember the field and the size of each group, so that you can add the places again when it leaves.
  corners: >-
    A field with exactly enough room is good enough. Groups that found no place still have a number, because the groups are numbered by arrival. If the number of fields is not a power of two, fill the rest with a value that never fits, like -1.
complexity:
  time: O(n + q log n)
  space: O(n + q)
  why: Each event walks once down and once up through the tree, and this takes about 18 steps each.
method:
  name: Walk down a segment tree
  spot:
    - You look for the first place where something is large enough
    - The values change between the questions
    - Searching and changing must both be fast
  steps:
    - Store the largest value of each part in a tree.
    - Look at the top to see whether there is an answer.
    - Go to the left child if it is good enough, and otherwise to the right one.
    - Change the value at the bottom, and repair the nodes above.
  why: >-
    A part has a good field if and only if its largest value is large enough. So if the left part passes the test, the first good field is there, since it comes before everything on the right. If it fails, it has no good field at all, and the first one must be on the right. So each step throws away one half and never the answer.
ways:
  - name: Go through the fields one by one
    time: O(n × q)
    note: Good for a few thousand fields.
  - name: Blocks of about 450 fields with their largest values
    time: O(q × √n)
    note: No tree needed, and fast enough here.
  - name: Binary search with a question for the largest value each time
    time: O(q log² n)
    note: Works with a finished segment tree, but asks more than needed.
  - name: Walk down the tree
    time: O(q log n)
    note: The search itself is a loop with two lines.
tips:
  - Make the number of leaves a power of two. Then the children of node i are 2i and 2i + 1, and you can go down without storing borders.
  - The same walk finds the k-th free place, if the nodes store counts in place of the largest value.
  - After a change, repair from the bottom to the top. Each node needs only its two children.
twists:
  - change: The group wants the field with the least room that is enough
    then: Now the order is by free places and not by number. Keep the fields in a sorted set, and take the first one that is large enough.
  - change: The group starts to look at field s
    then: Go up from field s until a right neighbour is good enough, and then down as before.
  - change: Which is the last field with enough room?
    then: Try the right child first.
practice:
  name: Hotel Queries
  url: https://cses.fi/problemset/task/1143
bug:
  hints:
    - In the samples, no group fills a field completely.
    - A field has 5 free places, and a group of 5 arrives. What does the walk do?
  broken: 'if (most[node] <= group) node++'
  fixed: 'if (most[node] < group) node++'
  why: A part with exactly enough room is good, but the broken line goes to the right. There may be no field with enough room, or only one that comes later.
---
A campsite has `n` fields in a row. Each field has some free places for tents at the start.

Groups arrive and leave all day. They are numbered `1`, `2`, `3` and so on, in the order in which they arrive. A group of `g` tents wants to stay together on one field. It drives along the fields from the first one and takes the first field with at least `g` free places. If there is none, the group drives on and does not stay.

When a group leaves, its places are free again.

## Input

The first line has `n` and `q`. The second line has the number of free places of each field. Each of the next `q` lines is one event. `+ g` means that a new group with `g` tents arrives. `- i` means that group `i` leaves. Only groups that are on a field leave.

## Output

For each group that arrives, print the number of its field, or `0` if it does not find one.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ q ≤ 200,000`
- `1 ≤ g ≤ 1,000,000,000`
- Every field has between `0` and `1,000,000,000` free places at the start
- At least one group arrives
