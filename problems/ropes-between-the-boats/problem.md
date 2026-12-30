---
title: Ropes between the boats
level: hard
topic: union-find
added: 2026-12-30T19:30:00+06:00
summary: Ropes between boats are tied and untied all day. After each change, how many separate groups of boats are there?
time: 3
memory: 256
samples: 2
notes:
  - After three ropes, the boats 1, 2 and 3 form a ring, so there are 2 groups. Without the rope between 1 and 2, they still hang together over boat 3. Without the next rope, boat 2 is alone.
  - Each boat is alone again after the second change.
hints:
  - Tying ropes is easy with groups that are joined. Untying is hard, because you do not know whether the group falls apart. But you know all changes before you start. For which time is each rope tied?
  - A rope is tied from one change to another one. Split the whole time into halves again and again. A rope that is tied during a whole part only needs to be joined once for this part.
  - Go into the first half with all ropes of the parts above, then come back and take the joins of this half away again. For this, you need joins that can be undone in the opposite order.
quiz:
  options: [bits, geometry, stacks]
  tell: >-
    You count connected groups while links appear and disappear. Joining groups is the basis, and since all changes are known, the time can be arranged so that links are never cut.
thinking:
  limits: >-
    There are up to 50,000 boats and 50,000 changes. A new search through all boats after each change needs about 2,500,000,000 steps or more. A few hundred steps for each change are fine.
  slow: >-
    After each change, go through all ropes and build the groups again. It is right and works for about 2,000 changes.
  pattern: >-
    Removing a link from joined groups is hard, but undoing the last join is easy. So arrange the work like a stack, where the ropes that were joined last are also removed first.
  build: >-
    Find the time from the first to the last change after which each rope is tied. Start with the whole day and all ropes. Join every rope that is tied during the whole part. Give the other ropes to the first half, the second half or both, depending on when they are tied. When a part is only one moment, write down the number of groups. When a part is done, undo its joins. The number of groups is part of what gets undone.
  corners: >-
    A rope that is never untied stays until the end. The same two boats can be tied again later, and that is a new rope. The boats of a rope can come in the other order when it is untied. Shortening the ways to the leader is not allowed, because this cannot be undone easily.
complexity:
  time: O(n + q log² q)
  space: O(n + q log q)
  why: Each rope is joined in at most about 2 × log q parts, and finding the leaders takes at most log n steps when the smaller group always joins the larger one.
method:
  name: Halve the time, undo the joins
  spot:
    - Links appear and disappear
    - All changes are known at the start
    - Joining is easy, and cutting is hard
  steps:
    - Turn each link into a stretch of time.
    - Join the links that cover the whole current part.
    - Solve both halves with the other links.
    - Undo the joins of this part in the opposite order.
  why: >-
    Take one moment. The parts that contain it go from the whole day down to this single moment. A rope that is tied at this moment is passed down until a part lies completely in its time, and there it is joined. This happens at the latest at the single moment itself. A rope that is not tied then is never joined in one of these parts, because each part contains the moment. All joins of other parts have been undone before. So at each moment, exactly the ropes that are tied are joined, and the number of groups is right.
ways:
  - name: Build the groups again each time
    time: O(q²)
    note: Simple, and good for testing.
  - name: Blocks of changes
    time: O(q √q × log n)
    note: Join all ropes that do not change in a block, and add the few others for each question.
  - name: Halve the time
    time: O(q log² q)
    note: Fast and short. It only works if all changes are known before.
tips:
  - Write the join so that it only stores which leader lost its place. This one number is enough to undo everything.
  - "Join the smaller group to the larger one. Without shortened ways, this rule alone keeps the ways short."
  - If a structure can only add but not remove, think about halving the time. The same trick works for many other structures.
twists:
  - change: The changes are not known before and must be answered at once.
    then: Much harder structures with trees for each group are needed.
  - change: Ask whether two given boats are in the same group at some moment.
    then: Store the questions at their moments, and compare the leaders when you arrive there.
  - change: Ropes are only untied and never tied.
    then: Go backwards through the changes and only join. No halving is needed.
practice:
  name: Dynamic Connectivity
  url: https://cses.fi/problemset/task/2133
bug:
  hints:
    - Everything is right as long as no join has to be undone after somebody has searched for a leader.
    - What does the search for a leader change in the broken version, and who brings it back?
  broken: 'while (leader[boat] !== boat) boat = leader[boat] = leader[leader[boat]]'
  fixed: 'while (leader[boat] !== boat) boat = leader[boat]'
  why: The broken line shortens the ways while it searches. Some boats then point directly to a leader from a join that is undone later. Undoing only brings back the old leader itself, so these boats stay in the wrong group.
---
In a harbour, there are `n` boats with the numbers 1 to `n`. At the start, no boats are tied together.

During the day, there are `q` changes. In each one, either a rope is tied between two boats, or a rope is taken away. Boats that are connected by ropes, directly or over other boats, form a group. A boat without any rope is a group of its own.

After each change, the harbour master wants to know how many groups there are.

## Input

The first line has `n` and `q`. Each of the next `q` lines has a sign and two different numbers `a` and `b`. The sign `+` means that a rope is tied between the boats `a` and `b`. The sign `-` means that this rope is taken away.

There is never more than one rope between two boats, and only existing ropes are taken away.

## Output

Print `q` lines, the number of groups after each change.

## Limits

- `2 ≤ n ≤ 50,000`
- `1 ≤ q ≤ 50,000`
