---
title: The same pattern in other colours
level: easy
topic: hashing
added: 2026-12-31T02:30:00+06:00
summary: Two scarves should have the same pattern, only with other colours. At which row is it clear that they do not?
time: 1
memory: 256
samples: 2
notes:
  - The colour 1 always becomes 5, 2 becomes 8 and 3 becomes 1. The whole pattern fits.
  - In the first scarf, the rows 1 and 3 have the same colour. In the second scarf, they do not.
hints:
  - Go through the rows one by one. What do you have to remember about each colour of the first scarf?
  - Remember by which colour it was replaced. If it comes again, it must be replaced by the same colour. Is this enough?
  - Two different colours must not become the same one. So keep a second map for the other direction, from the second scarf to the first one.
quiz:
  options: [strings, two-pointers, union-find]
  tell: >-
    You have to remember a partner for each colour and find it again quickly. This is what a map is for.
thinking:
  limits: >-
    There are up to 200,000 rows and very many possible colours. Comparing each row with all earlier rows would take 20,000,000,000 steps. A map finds the earlier partner directly.
  slow: >-
    For each row, go through all earlier rows. Both scarves must agree on whether the two rows have the same colour. This is fine for a few thousand rows.
  pattern: >-
    A pattern is the same if the colours can be paired up, one with one. So every colour gets exactly one partner, on both sides.
  build: >-
    Use two maps. For each row, look at the colour of the first scarf and the colour of the second scarf. If one of them already has a partner, it must be the other colour of this row. If not, stop and print the row. If both are new, store them as partners in both maps.
  corners: >-
    A colour can keep its own number, or it can become a number that appears in the first scarf as another colour. This is fine, because the two scarves are separate. If every row fits, print 0. A single row always fits.
complexity:
  time: O(n)
  space: O(n)
  why: Each row needs two looks into maps, and each colour is stored once in each map.
method:
  name: Partners in both directions
  spot:
    - Names are replaced by other names
    - Each name must always get the same partner
    - No two names may share a partner
  steps:
    - Keep one map for each direction.
    - Take the next pair.
    - Check both maps for an older partner.
    - Store the pair if both sides are new.
  why: >-
    As long as no row fails, the first map gives each colour of the first scarf exactly one partner, and the second map does the same for the second scarf. So the colours are paired one with one, and replacing them turns the first scarf into the second one. If a row fails, one of its colours has a partner from an earlier row that is different. Then two rows are equal in one scarf and different in the other one, and no way of replacing colours can repair this. So the first row that fails is exactly where the pattern stops to fit.
ways:
  - name: Compare with all earlier rows
    time: O(n²)
    note: No maps at all. Good for testing.
  - name: Compare the last places
    time: O(n)
    note: For each colour, store the row where it was seen last. In both scarves, this row must be the same.
  - name: Partners in both directions
    time: O(n)
    note: Says clearly what is going on, and also gives you the pairs.
tips:
  - If a rule says that things match one with one, check both directions. A single map only checks one of them.
  - Keep the two sides in separate maps, even if they use the same numbers. Otherwise, their meanings get mixed up.
  - A pattern can also be written as numbers of first appearance, like 1 2 1 3. Two patterns are the same if these numbers are equal.
twists:
  - change: There are many scarves, and you want groups with the same pattern.
    then: Replace each colour by the number of its first appearance. The new row is the name of the group.
  - change: Two colours may become the same one.
    then: Drop the second map. Then only the first direction matters.
  - change: Find all places in a long scarf where a short pattern appears.
    then: Store for each row the distance to the last row with the same colour, and search with KMP.
practice:
  name: Isomorphic Strings
  url: https://leetcode.com/problems/isomorphic-strings/
bug:
  hints:
    - In the samples, no two colours of the first scarf get the same partner.
    - Take the scarves 1 2 and 7 7. Is this the same pattern? What does the program say?
  broken: 'if ((there.get(one) ?? other) !== other) return i + 1'
  fixed: 'if ((there.get(one) ?? other) !== other || (back.get(other) ?? one) !== one) return i + 1'
  why: The broken line only checks that each colour of the first scarf always gets the same partner. But two different colours could get the same one. Then the second scarf has a simpler pattern than the first one.
---
Two people knit scarves. Each scarf has `n` rows, and each row has one colour. The colours are written as numbers.

The second scarf should have the same pattern as the first one, only with other colours. For this, you choose a new colour for each colour of the first scarf. The same colour must be replaced in the same way everywhere, and two different colours must get two different new colours. A colour may also stay as it is.

Go through both scarves from the first row on. What is the first row at which it is clear that the patterns are not the same?

## Input

The first line has `n`. The second line has the colours of the first scarf, and the third line has the colours of the second one.

## Output

Print the number of the first row such that the rows up to this one do not have the same pattern. If the whole scarves have the same pattern, print `0`.

## Limits

- `1 ≤ n ≤ 200,000`
- each colour is from `1` to `1,000,000,000`
