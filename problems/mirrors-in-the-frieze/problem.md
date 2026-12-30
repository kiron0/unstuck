---
title: Mirrors in the frieze
level: hard
topic: strings
added: 2026-12-30T23:20:00+06:00
summary: Some parts of a long row of tiles read the same from both ends. Count the different ones and find the most valuable.
time: 2
memory: 512
samples: 2
notes:
  - The mirror parts are a, b, c, aba, aca, bacab and abacaba. The last one appears once and has 7 tiles, so its value is 7. The part a is worth 4.
  - The mirror parts are a, b and aa. Both a and aa have the value 2.
hints:
  - Add one more tile at the end of the row. How many mirror parts can appear for the first time with this tile?
  - It is at most one, the longest mirror part that ends at the new tile. It comes from an earlier mirror part with the same tile on both sides. How do you find the longest one that fits?
  - Keep one place for each different mirror part, with a link to the longest shorter mirror part at its end. Follow the links until the tiles on both sides are equal. At the end, hand the counts along the links, from long to short.
quiz:
  options: [two-pointers, dynamic-programming, tries]
  tell: >-
    You have to know all different parts that are their own mirror, and how often each one appears. There are few of them, and each new letter adds at most one.
thinking:
  limits: >-
    There are up to 200,000 tiles. A row of equal tiles has about 20,000,000,000 mirror parts, if you count each place. But there are never more different ones than tiles.
  slow: >-
    Walk out from each middle and count each mirror part in a map. This is fine for rows with about 1,000 tiles.
  pattern: >-
    All mirror parts that end at the same tile sit inside the longest one of them. And as this one is a mirror, the shorter ones also appear at its beginning, so they are already known.
  build: >-
    Store for each mirror part its length, its link and the ways to larger parts with one more tile on both sides. Two helpers come first, one with length -1 and one with length 0. For each tile, begin at the longest mirror part that ended at the last tile. Follow links until the tile before this part equals the new tile. If the larger part is not known, create it, and find its link in the same way. Count 1 for it. At the end, go from the newest part to the oldest and add its count to its link.
  corners: >-
    A single tile is always a mirror part. It comes from the helper with length -1. The link of a single tile goes to the empty helper. Find the link before you store the new part, or it can find itself. The value can be larger than 32 bits allow.
complexity:
  time: O(n)
  space: O(n × 26)
  why: Each tile makes the current part at most two tiles longer, and each link makes it shorter, so there are at most about n link steps. The table has 26 ways for each part.
method:
  name: Tree of all mirror parts (palindrome tree)
  spot:
    - Different palindromes, or how often each one appears
    - The text is read from left to right
    - Counting all places one by one is too slow
  steps:
    - Keep the longest mirror part at the end.
    - Follow links until one more tile fits on both sides.
    - Create the new part and its link if needed.
    - Hand the counts to the shorter parts at the end.
  why: >-
    Let P be the longest mirror part that ends at the new tile. Any shorter mirror part at this end lies inside P. Mirrored in P, it stands at the beginning of P, and it still reads the same. So it was there before, and only P can be new. This is why one step for each tile is enough. The count of a place says how often its part was the longest one at an end. But whenever a part ends somewhere, its link part ends there too. So the true count is the own count plus the counts of all parts that link to it. A link always leads to an older part, so going from the newest to the oldest adds everything in the right order.
ways:
  - name: Walk out from each middle
    time: O(n²)
    note: With a map of texts it is slower, but it is good for testing.
  - name: Radius for each middle and hashes
    time: O(n log n)
    note: Find all radii in linear time, and name the parts by hashes. It works, but it needs more ideas.
  - name: Tree of all mirror parts
    time: O(n)
    note: Short code, and it can answer after each new letter.
tips:
  - Draw the tree for abacaba by hand. Each arrow puts the same letter on both sides, and each link goes to the longest mirror part at the end.
  - The helper with length -1 saves special cases. Every letter fits around it, so the walk along the links always stops.
  - Whenever you count with links, think about the order. A place must be complete before it hands its count on.
twists:
  - change: You want the number of mirror parts at all places together.
    then: For each part, store how many links lead to the end. Add this number for the longest part at each tile.
  - change: Cut the row into the fewest mirror parts.
    then: For each tile, all mirror parts that end there are on the links. A second link that skips equal steps makes this fast.
  - change: Letters are also removed at the end.
    then: Keep the longest part for each earlier position. Use a direct table for the walk along the links, because the simple argument about the number of steps is no longer true.
practice:
  name: Number of Palindromes
  url: https://www.spoj.com/problems/NUMOFPAL/
bug:
  hints:
    - In the samples, no part has to get counts from a part that got counts itself.
    - Take the row aaa. How often does aa appear? In which order do the counts move from aaa to aa and to a?
  broken: 'for (let part = 2; part < parts; part++) {'
  fixed: 'for (let part = parts - 1; part > 1; part--) {'
  why: The broken line begins with the oldest part. It hands its count on before it has received the counts of longer parts, and its value is computed too early. Links lead from newer to older parts, so you must begin with the newest one.
---
Along the wall of an old palace runs a frieze, a single long row of tiles. Each tile has a pattern, written as a small letter.

A mirror part is a piece of the row, at least one tile long, that reads the same from left to right and from right to left. The same mirror part can appear at several places, and these places may overlap.

A painter wants to copy one mirror part. Its value is its number of tiles times the number of places where it appears.

How many different mirror parts are there, and what is the largest value?

## Input

The first line has the row of tiles, with small letters from `a` to `z`.

## Output

Print the number of different mirror parts and the largest value.

## Limits

- the row has from `1` to `200,000` tiles
