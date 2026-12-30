---
title: Cushions in the cinema
level: hard
topic: network-flow
added: 2026-12-30T19:30:00+06:00
summary: Some seats have a black or a white cushion, others are empty. Fill them so that as many neighbours as possible differ.
time: 2
memory: 256
samples: 2
notes:
  - Put W and B into the first row and W and B into the second row. This gives BWB and WBB, and 5 of the 7 pairs differ. The two given cushions do not fit into the same chess pattern, so at least 2 pairs are lost.
  - With a pattern like a chess board, all 4 pairs differ.
hints:
  - If all seats were empty, a pattern like a chess board would be perfect. The given cushions fit into one of the two chess patterns. What is lost when two neighbours follow different patterns?
  - Change the question. For each seat, ask whether it follows pattern A or pattern B. Neighbours with the same pattern have different colours. So you want as few neighbours as possible with different patterns.
  - The given cushions fix the pattern of their seats. So you have to separate all fixed A seats from all fixed B seats, and each pair of neighbours that you cut costs 1. This is a cheapest cut.
quiz:
  options: [greedy, bitmask-dp, graphs]
  tell: >-
    Each item must choose one of two sides, some are fixed, and each neighbouring pair on different sides costs something. That is a cut between two groups.
thinking:
  limits: >-
    The cinema has at most 40 rows with 40 seats, so there are at most 1,600 seats and 3,120 pairs of neighbours. A flow in a network of this size is fine. Trying all fillings is not.
  slow: >-
    Try both colours for each empty seat. With 15 empty seats, there are 32,768 fillings, and with 30, there are more than a billion.
  pattern: >-
    Rewarding different neighbours is hard to express as a cut, because a cut punishes different sides. So flip the colours on every second seat, like on a chess board. Then different becomes equal, and the reward becomes a cost.
  build: >-
    Give each seat a place in a network. Seats with a fixed pattern A are joined with the start without a limit, and seats with a fixed pattern B are joined with the end. Neighbouring seats are joined with the limit 1 in both directions. Find the largest flow from the start to the end. It is equal to the cheapest cut, so to the number of pairs that cannot differ. The answer is the number of all pairs minus the flow.
  corners: >-
    If all given cushions follow the same pattern, or if there are none, all pairs can differ. A cinema with one seat has no pairs. The limit between neighbours must hold in both directions, because each of the two seats can be on either side.
complexity:
  time: O(f × h × w)
  space: O(h × w)
  why: Each search through the network visits every seat at most once and adds at least 1 to the flow f, which is never larger than the number of pairs.
method:
  name: Two sides, flip every second one, cheapest cut
  spot:
    - Each item gets one of two values
    - Some values are fixed
    - Each pair of neighbours gives a reward or a cost
    - The neighbours form a grid or two groups
  steps:
    - Flip the values of one of the two groups.
    - Join fixed items with the start or the end.
    - Join neighbours in both directions with their cost.
    - Subtract the largest flow from the best imaginable total.
  why: >-
    Choose any filling and look at the patterns of all seats. Put all A seats on the side of the start and all B seats on the side of the end. This is a cut that never separates a fixed seat from its side. Its cost is the number of neighbours with different patterns, and these are exactly the pairs with the same colour. The other way round, each cut without broken fixed links gives a filling with this number of lost pairs. So the cheapest cut is the smallest loss. The cheapest cut always has the same size as the largest flow.
ways:
  - name: Try all fillings
    time: O(2^e × h × w)
    note: For up to about 15 empty seats e. Good for testing.
  - name: Table along the rows
    time: O(2^w × h × w)
    note: Remember the colours of the last w seats. This is good if one side is at most about 15.
  - name: Largest flow
    time: O(f × h × w)
    note: Works for large halls, and the prices of the pairs may differ.
tips:
  - "Ask first what a cut can say: these two are on different sides, so pay. If your task says the opposite, look for something to flip."
  - Flipping only works if the items can be split into two groups with all pairs between the groups. A grid always can.
  - Count the loss, not the gain. The best imaginable total minus the smallest loss is often easier than the gain itself.
twists:
  - change: Each empty seat has a price for black and another one for white.
    then: Join the seat with the start and the end with these prices as limits, after flipping.
  - change: Neighbours should have the same colour.
    then: Leave out the flipping. The rest is the same.
  - change: There are three colours.
    then: A single cut is not enough any more, and the task becomes very hard. Use the table along the rows for small halls.
practice:
  name: Zebraness
  url: https://atcoder.jp/contests/abc193/tasks/abc193_f
bug:
  hints:
    - In the samples, all ways through the network only go to the right or down.
    - The first seat follows pattern B, and the last seat follows pattern A. In which direction must the flow move between them?
  broken: 'connect(seat, next, 1, 0)'
  fixed: 'connect(seat, next, 1, 1)'
  why: The broken line lets the flow move only to the right and down. A pair costs 1, no matter which of the two seats is on the side of the start. So the link needs the limit 1 in both directions.
---
The seats of a small cinema stand in `h` rows with `w` seats each. On some seats, there is already a cushion, either a black or a white one. All other seats are still empty, and you have enough cushions of both colours for them.

The owner likes it colourful. Two seats are neighbours if they are directly beside each other in a row, or directly in front of each other in a column. For each pair of neighbours with different colours, the owner gives you one free ticket.

You cannot move the cushions that are already there. How many tickets can you get at most?

## Input

The first line has `h` and `w`. Each of the next `h` lines has `w` letters. A `B` is a black cushion, a `W` is a white one, and a `.` is an empty seat.

## Output

Print the largest number of tickets.

## Limits

- `1 ≤ h, w ≤ 40`
