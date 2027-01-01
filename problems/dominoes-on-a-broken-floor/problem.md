---
title: Dominoes on a broken floor
level: hard
topic: matching
added: 2027-01-01T20:12:00+06:00
summary: Some tiles of a floor are broken. How many dominoes fit on the good ones without lying on each other?
time: 2
memory: 256
samples: 2
notes:
  - The floor has 7 good tiles, so at most 3 dominoes fit. One way is to put one on the first two tiles of each row. The last tile of the first row stays empty.
  - Each good tile has only broken tiles around it.
hints:
  - A domino always covers two tiles that are next to each other. Colour the floor like a chessboard. What can you say about the two tiles?
  - So each domino joins one dark tile with one light tile. What is the question now, if you forget the floor?
  - Give each dark tile a light partner. If all partners are taken, ask the dark tile that has one to look for another one. Repeat this along a chain.
quiz:
  options: [dynamic-programming, greedy, network-flow]
  tell: >-
    Each domino joins two tiles of different colours on a chessboard. So you look for the largest number of pairs between two groups.
thinking:
  limits: >-
    The floor has up to 60 × 60 = 3,600 tiles, which is far too much for trying all ways. A table over the border of the filled part would need 2 to the power of 60 entries. Each tile has at most 4 partners, so chains of partners are fast enough.
  slow: >-
    Go through the tiles. For each free one, leave it empty, or put a domino to the right or downwards.
  pattern: >-
    Two tiles next to each other always have different colours on a chessboard. So the floor is a network between two groups, and a domino is a pair.
  build: >-
    Go through all dark good tiles. For each one, look at the good tiles around it. If one of them is free, or if its dark partner can find another tile, take it. Mark the light tiles that were already asked in this round. Count how often a dark tile finds a partner.
  corners: >-
    Taking the first free tile without any change later is not always right. The last tile of a row and the first tile of the next row are not next to each other. The floor can be completely broken. With only one row or one column, each tile has at most two partners.
complexity:
  time: O(t²)
  space: O(t)
  why: Here t is the number of tiles. For each dark tile, each light tile is asked at most once.
method:
  name: Chessboard colours and partner chains
  spot:
    - Pieces cover two neighbouring squares
    - Some squares cannot be used
    - As many pieces as possible are wanted
  steps:
    - Colour the squares like a chessboard.
    - Join each dark square with its light neighbours.
    - Look for a partner for each dark square.
    - Let earlier squares change their partner if needed.
  why: >-
    Every domino covers one dark and one light tile, and no tile is covered twice. So each way to lay dominoes is a set of pairs between dark and light tiles, and each such set of neighbours is a way to lay them. The question is therefore the largest set of pairs. If a set is not the largest one, there is a chain that starts at a free dark tile, ends at a free light tile, and uses in turn a new pair and an old pair. Changing the whole chain gives one pair more. The search finds such a chain if there is one. A dark tile that finds none now will not find one later either, so one try for each tile is enough.
ways:
  - name: Try all ways
    time: O(3ᵗ)
    note: Only for about 15 tiles. Good for testing.
  - name: Table over the border of the filled part
    time: O(h × w × 2ʷ)
    note: Good if the floor is narrow, up to about 20 tiles wide.
  - name: Partner chains
    time: O(t²)
    note: In practice much faster, since most tiles find a partner after few steps.
  - name: Largest flow
    time: O(t × √t)
    note: The same network with a source and a sink. Needed only for very large floors.
tips:
  - On a grid, colour the squares like a chessboard first. Many questions about neighbours then have two sides.
  - Ask the free partners first. This makes the chains short.
  - Put a border of broken tiles around the floor. Then no neighbour check is needed.
twists:
  - change: As few squares as possible should be broken so that no domino fits any more.
    then: This number is the same as the largest number of pairs (theorem of Koenig).
  - change: Each domino has a value that depends on its two tiles.
    then: Use a flow with costs, and stop when one more pair brings no gain.
  - change: The pieces cover three tiles in a row.
    then: There are no two sides any more, and no fast method is known. Use a table for narrow floors.
practice:
  name: D - Maxflow
  url: https://atcoder.jp/contests/practice2/tasks/practice2_d
bug:
  hints:
    - In the samples, every dark tile finds a free partner at once, or there is none at all.
    - What should happen if the only light tile next to a dark one is taken already? Can the other dark tile move to another place?
  broken: 'if (partners[light] === FREE) {'
  fixed: 'if (partners[light] === FREE || findPartner(partners[light])) {'
  why: A dark tile that came earlier may have to change its partner. The broken line never changes a pair, so a bad first choice stays.
---
The floor of an old hall has `h` rows with `w` square tiles each. Some tiles are broken.

You have as many dominoes as you want. Each domino covers exactly two tiles that share a side. You may put a domino only on two good tiles, and no tile may be covered by two dominoes.

What is the largest number of dominoes that fit on the floor?

## Input

The first line has `h` and `w`. Each of the next `h` lines has one row of the floor with `w` signs: `.` is a good tile, and `#` is a broken one.

## Output

Print the largest number of dominoes.

## Limits

- `1 ≤ h, w ≤ 60`
