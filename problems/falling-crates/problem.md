---
title: Falling crates
level: hard
topic: segment-trees
added: 2026-12-28T21:56:00+06:00
summary: Crates drop onto a long floor and pile up. After each one, tell how high its top is.
time: 2
memory: 256
samples: 2
notes:
  - The second crate rests on the first one, although it only overlaps it at places 3 and 4. The third one falls down to the floor.
  - The last crate is as wide as the floor and lands on the higher of the two others.
hints:
  - Where does a crate stop? You need one number about all the places below it.
  - It stops at the highest place under it. After that, all these places have the same new height. So you need the maximum of a range, and you have to set a whole range at once.
  - Keep the floor in a segment tree. When a crate covers a whole part of the tree, leave a mark there and do not go deeper. A later question that goes below this part must also look at the mark.
quiz:
  options: [stacks, heaps, fenwick-trees]
  tell: >-
    You change whole ranges and ask for the maximum of ranges, both many times and mixed. A segment tree can do it if you leave marks on whole parts instead of touching every place.
thinking:
  limits: >-
    50,000 crates on 100,000 places. A crate can be as wide as the floor, so touching each place takes up to 5 billion steps. Each crate may cost about `log w`.
  slow: >-
    Keep the height of every place, look for the maximum below a crate, and write the new height into each place. Under a wide crate, all of these places get the same value, and you write it a hundred thousand times.
  pattern: >-
    Be lazy. If a whole block gets one value, write it once at the block. You only owe the details to someone who asks for a smaller part, and they walk past your mark on the way down.
  build: >-
    Each part of the tree stores its highest point, and a mark for a crate that covered all of it. To ask, combine the parts that lie completely inside the range, and the marks on the way there. Add the height of the crate, then store the result in the same range.
  corners: >-
    New values are never lower than the old ones in the range, so an old mark further down does no harm. A crate that only touches another one at the side does not rest on it. The heights can add up to 50 billion, which is more than 32 bits.
complexity:
  time: O(n log w)
  space: O(w)
  why: Each crate asks once and stores once, and both visit about 4 parts on each level.
practice:
  name: Falling Squares
  url: https://leetcode.com/problems/falling-squares/
bug:
  hints:
    - Drop a narrow crate onto the middle of a wide one.
    - The question goes deeper than the part where the wide crate left its mark. Who remembers the mark?
  broken: return Math.max(ask(2 * part, low, middle), ask(2 * part + 1, middle + 1, high))
  fixed: return Math.max(mark[part], ask(2 * part, low, middle), ask(2 * part + 1, middle + 1, high))
  why: A wide crate leaves a mark on a whole part and stores nothing below it. The broken line walks past the mark, so a narrow crate falls straight through.
---
A crane drops `n` crates onto a floor with `w` places in a row, one after another. A crate is `h` high and covers all places from `a` to `b`.

A crate falls straight down until it lies on the floor or on another crate. It stays level, even if only a small part of it is supported. After each crate, find how high its top is above the floor.

## Input

The first line has `n` and `w`. Each of the next `n` lines has `a`, `b` and `h` for one crate, in the order in which they fall.

## Output

Print one line for each crate, the height of its top.

## Limits

- `1 ≤ n ≤ 50,000`
- `1 ≤ w ≤ 100,000`
- `1 ≤ a ≤ b ≤ w`
- Every crate is between `1` and `1,000,000` high
