---
title: Glass over the seedlings
level: hard
topic: matching
added: 2027-01-02T12:12:00+06:00
summary: A sheet of glass covers two squares side by side. How few sheets protect every seedling?
time: 1
memory: 256
samples: 2
notes:
  - One sheet covers the two seedlings at the top left. Two more sheets cover the four seedlings in the last row.
  - The seedlings stand in a row of three. One sheet covers two of them, and a second sheet is needed for the last one.
hints:
  - How many seedlings can one sheet protect at most? When is it less?
  - Suppose you have p sheets that each protect two seedlings, and no seedling is under two of them. How many more sheets do you need for the rest?
  - So you want as many such pairs of neighbours as possible. Colour the squares like a chessboard. What does this tell you about each pair?
quiz:
  options: [greedy, bitmask-dp, network-flow]
  tell: >-
    Each sheet joins at most two neighbours. The more pairs without a common member you find, the fewer sheets you need.
thinking:
  limits: >-
    A garden has up to 3,600 squares. So trying ways to place the sheets is hopeless. But each seedling has at most four neighbours, so the network of neighbours is small.
  slow: >-
    Take the first seedling without glass, try all ways to cover it, and go on.
  pattern: >-
    Everybody has to be covered, alone or in a pair. Each pair saves exactly one sheet.
  build: >-
    Count the seedlings. Then find the largest number of pairs of neighbours so that no seedling is in two pairs. Two neighbours always have different colours on a chessboard. So go through the seedlings on dark squares and search for a partner on a light square. If a partner is taken, ask if its dark seedling can find another one. The answer is the number of seedlings minus the number of pairs.
  corners: >-
    A seedling without neighbours needs its own sheet. The glass may lie over empty squares, over other glass or over the border of the garden. If there is no seedling, no sheet is needed.
complexity:
  time: O(s²)
  space: O(s)
  why: With s seedlings, each search looks at each link at most once. In practice, a few rounds are enough.
method:
  name: Cover everybody with the most pairs
  spot:
    - Every item must be covered
    - One cover takes one item or two neighbours
    - Covers may overlap
  steps:
    - Link the items that fit together.
    - Find the most pairs without a shared item.
    - Give each item that is left its own cover.
    - The answer is items minus pairs.
  why: >-
    With p separate pairs, p sheets protect 2 × p seedlings. Each other seedling gets its own sheet, so s - p sheets are enough. Now take any way with as few sheets as possible. Go through its sheets, and let each sheet keep only those seedlings that no earlier sheet has protected. Each sheet still keeps at least one, because otherwise it would be useless. Some sheets keep two, and these are separate pairs. If there are q of them, the number of sheets is s - q. Since q can never be larger than the largest number of pairs, no way needs less than s - p sheets.
ways:
  - name: Try all ways
    time: O(4ˢ)
    note: Good for testing with about 12 seedlings.
  - name: Chains of partners
    time: O(s²)
    note: One search for each dark seedling. If a round marks each visited seedling only once, it is very fast.
  - name: Searches in layers
    time: O(s × √s)
    note: The method of Hopcroft and Karp finds many pairs in each round.
tips:
  - If every item must be covered by pairs or alone, count what each pair saves.
  - On a grid, neighbours always have different chessboard colours. This gives a network with two sides.
  - A greedy choice of pairs can leave single items behind. Use chains to repair it.
twists:
  - change: The sheets may not overlap and may not lie on empty squares.
    then: Then a seedling without a partner cannot be covered at all. Check if the pairs take in everybody.
  - change: A sheet covers a square of 2 by 2.
    then: Then pairs are not enough, and the question becomes very hard for large gardens. For narrow ones, go row by row with sets of covered squares.
  - change: Small sheets for one square are cheaper than large ones.
    then: If a large one costs less than two small ones, take as many pairs as possible. Otherwise, take only small ones.
practice:
  name: Antenna Placement
  url: https://onlinejudge.org/external/103/10349.pdf
bug:
  hints:
    - In the samples, at most one seedling stays without a partner.
    - Try two seedlings that are far away from each other. How many sheets do they need?
  broken: 'return Math.ceil(seedlings / 2)'
  fixed: 'return seedlings - pairs'
  why: Not every seedling has a free neighbour. The broken line believes that all of them can be put into pairs.
---
A garden is a grid with `h` rows and `w` columns. Some squares have a small seedling. Tonight it will be cold, so each seedling needs glass above it.

Each sheet of glass is as large as two squares side by side. You can put it over two squares next to each other in a row or in a column. It does not matter if one of them is empty. A sheet can also lie partly on another sheet, or stick out over the border of the garden.

How many sheets do you need at least to protect all seedlings?

## Input

The first line has `h` and `w`. Then `h` lines follow with `w` characters each. `*` is a seedling, and `.` is an empty square.

## Output

Print the smallest number of sheets.

## Limits

- `1 ≤ h, w ≤ 60`
