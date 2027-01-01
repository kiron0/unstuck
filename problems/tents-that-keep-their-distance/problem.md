---
title: Tents that keep their distance
level: hard
topic: matching
added: 2027-01-01T00:24:00+06:00
summary: No two tents may stand side by side on a stony meadow. How many tents fit?
time: 3
memory: 256
samples: 2
notes:
  - The four corners and the field in the middle get a tent. No two of them share a side.
  - All fields are in one row, and every second one gets a tent.
hints:
  - If the meadow had no stones, how would you place the tents? Does this still work with stones?
  - Colour the meadow like a chessboard. Two fields that touch always have different colours. So you have two groups, and all problems are between the groups.
  - Pair up free fields that touch, and make as many such pairs as possible. In each pair, at most one field gets a tent. So you lose at least one field for each pair, and it turns out that you never lose more.
quiz:
  options: [greedy, network-flow, bitmask-dp]
  tell: >-
    You look for the largest group without a conflict, and all conflicts are between two sides of a chessboard. In such a network, this is the number of all places minus the largest pairing.
thinking:
  limits: >-
    The meadow has up to 3,600 fields. Trying all sets is hopeless, and even a row can have 60 fields, so there are too many patterns for one row. But there are only about 7,000 pairs of neighbours, and a largest pairing can be found with chains of moves.
  slow: >-
    Go row by row, and keep the best result for each pattern of tents in the last row. This works up to a width of about 10.
  pattern: >-
    Each pair of neighbours forbids one of its fields. If you have pairs that share no field, each of them costs at least one tent. The network has two sides, and for such networks, this simple limit is always reached.
  build: >-
    Count the free fields. For each free field with an even sum of row and column, try to find a partner among its free neighbours. If a neighbour already has a partner, ask this partner to look for another one, and so on. Each success is one more pair. The answer is the number of free fields minus the number of pairs.
  corners: >-
    A meadow without any free field has the answer 0. A free field without free neighbours always gets a tent. Always the better one of the two chessboard colours is not enough, because the stones can make a mix of both colours better.
complexity:
  time: O(f²)
  space: O(f)
  why: With f free fields, there are at most f / 2 searches. Each of them visits each field at most once and has at most four neighbours to check.
method:
  name: All places minus the largest pairing
  spot:
    - The largest group in which nobody disturbs anybody
    - Conflicts exist only between two sides
    - A greedy choice can be wrong
  steps:
    - Split the places into two sides.
    - Join each two places that are in conflict.
    - Find a largest pairing with chains of moves.
    - Subtract the number of pairs from the number of places.
  why: >-
    In each pair of the pairing, at most one field can have a tent, so at least one field is lost for each pair. The pairs share no field, so the number of tents is at most f minus the number of pairs. Now to the other direction. Start at all even fields without a partner, and walk along chains, from even to odd over any link, and from odd to even only to the partner. Give tents to all even fields that you reach, and to all odd fields that you do not reach. No two of these fields touch, because each neighbour of a reached even field is reached too. And each pair loses exactly one field, because both of its fields are reached or none of them. So this plan has exactly f minus the number of pairs tents.
ways:
  - name: Patterns row by row
    time: O(h × 3^w)
    note: Only for narrow meadows. Good for testing.
  - name: Cheapest cut
    time: O(f²)
    note: Give the fields to a source and a sink by colour, and cut one field of each conflict. It is the same number, and it also works if the fields have different values.
  - name: Pairs by chains
    time: O(f²)
    note: Short code. For much larger meadows, use many shortest chains at the same time.
tips:
  - On a grid, always check if a chessboard colouring makes your network two-sided.
  - The size of the largest group without conflicts is easy only for two-sided networks. In general, nobody knows a fast way.
  - A largest pairing also proves the answer. If you can show p pairs that share no field, nobody can place more than f - p tents.
twists:
  - change: Tents may not touch in the diagonal direction either.
    then: The network is not two-sided any more. Use patterns row by row, which is only possible for a narrow meadow.
  - change: People look to the left, to the right and to both front corners, and nobody may see somebody else.
    then: Two such places are always in neighbouring columns. So take even and odd columns as the two sides.
  - change: You want to place as many mats of 1 by 2 fields as possible.
    then: This is the largest pairing itself.
practice:
  name: Maximum Students Taking Exam
  url: https://leetcode.com/problems/maximum-students-taking-exam/
bug:
  hints:
    - In the samples, no field ever has to change its partner.
    - A field takes the first free neighbour as its partner. Later, another field has only this one neighbour. What should happen now?
  broken: 'if (partner[near] >= 0) continue'
  fixed: 'if (partner[near] >= 0 && !pair(partner[near])) continue'
  why: The broken line gives up as soon as a neighbour is taken. But its partner may be able to move to another field, and then there is one more pair. With too few pairs, the answer is too large.
---
A meadow is divided into `h` rows with `w` fields each. On some fields, there are stones. A group of campers wants to put up as many tents as possible.

Each tent stands on one field without stones. But nobody wants to hear the neighbours snoring. So two tents may never stand on fields that share a side. Fields that only touch at a corner are fine.

How many tents can they put up?

## Input

The first line has `h` and `w`. Each of the next `h` lines has `w` characters. A `.` is a free field, and a `#` is a field with stones.

## Output

Print the largest possible number of tents.

## Limits

- `1 ≤ h, w ≤ 60`
