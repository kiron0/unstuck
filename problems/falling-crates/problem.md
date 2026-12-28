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
method:
  name: Leave a mark on the whole block
  spot:
    - You change a whole range at once
    - You ask for the maximum of a range in between
    - Both happen many times
  steps:
    - Build a tree over all places. Each part knows the maximum of its range.
    - To change a range, stop at each part that lies completely inside. Store the value and leave a mark there.
    - On the way down and back, keep the maximum of the parts above up to date.
    - To ask, combine the parts inside the range with every mark you pass on the way.
  why: >-
    A range splits into at most two parts on each level that lie inside, and the walk touches only a few more. A mark says that something covers the whole part, so it counts for each question below it. New tops are never lower than what they cover, so the largest value on the way is always the right one.
ways:
  - name: Write every place
    time: O(n × w)
    note: Up to about 10,000 crates on 10,000 places.
  - name: Compare with every earlier crate
    time: O(n²)
    note: Independent of the width. Good up to about 20,000 crates.
  - name: A tree with marks
    time: O(n log w)
    note: For many crates on a wide floor.
tips:
  - Before you write code, answer two questions. How do two parts combine, and what does a mark mean?
  - Give the tree four times as many entries as places, or round the size up to a power of two.
  - Leave marks where they are only if a new value beats an old one in any case, as here. Otherwise push the mark down first.
twists:
  - change: A range gets lower again
    then: Marks can no longer stay. Push them down before you go deeper, and store when they were made.
  - change: Add a value to a range
    then: Two marks on the same part are added together, and the maximum of the part rises by the same amount.
  - change: The floor is a billion places wide
    then: Only the ends of the crates matter. Sort them, number them, and use these numbers as places.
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
