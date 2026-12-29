---
title: Birds in the wind
level: hard
topic: hashing
added: 2026-12-30T04:20:00+06:00
summary: Paper birds hang below each other and turn in the wind. How many different shapes are there among all parts?
time: 2
memory: 256
samples: 2
notes:
  - There are three shapes, a single bird, a bird with two single ones below it, and the whole thing. The parts of the birds 2 and 3 have the same shape, with 3 birds each.
  - Each bird has only one below it, so all four parts have different sizes.
hints:
  - When do two parts have the same shape? Describe it with the parts that hang directly below the two top birds.
  - The parts below must have the same shapes, each one the same number of times. If all shapes there already had numbers, how would you compare two birds?
  - Give each shape a number. For a bird, write down the numbers of the parts below it in sorted order. The same list means the same shape. A map from lists to numbers does the rest.
quiz:
  options: [binary-search, greedy, geometry]
  tell: >-
    You have to find equal things among many, and comparing all pairs is too slow. So each thing needs a short name that is the same exactly for equal ones.
thinking:
  limits: >-
    There are up to 200,000 birds, so there are 20 billion pairs of parts. Even one comparison can take long.
  slow: >-
    Write down each part as a text with brackets, with the texts of the parts below in sorted order. Then count the different texts.
  pattern: >-
    The texts can get very long, but you never need the whole text. A small number for each shape that you have seen is enough, because equal numbers mean equal shapes.
  build: >-
    Each bird hangs from one with a smaller number. So go from the last bird to the first, and all parts below are ready when you need them. Sort the numbers of the shapes below the bird and join them to a key. If the key is new, it gets the next number. Count how often each number appears, and how many birds the part has.
  corners: >-
    A single bird has an empty key, which is also a shape. The order below a bird must not matter, so sorting is needed. Join the numbers with a space between them, or 1 and 23 look like 12 and 3. If each shape appears only once, the second answer is 0.
complexity:
  time: O(n log n)
  space: O(n)
  why: Each bird is in the list of only one other bird. So all lists together have fewer than n numbers, and sorting them takes the most time.
method:
  name: Numbers for shapes
  spot:
    - Find equal parts of a tree
    - The order of the branches does not matter
    - Compare whole structures many times
  steps:
    - Handle the outer parts first.
    - Sort the numbers of the parts directly below.
    - Look the sorted list up in a map, or give it a new number.
    - Compare numbers in place of whole parts.
  why: >-
    Suppose that the numbers are right for all smaller parts, so equal numbers mean equal shapes. Two birds have parts of the same shape exactly if you can pair the parts below them, so that the two in each pair have the same shape. This works exactly if both have the same numbers equally often, and so the same sorted list. The map gives the same number to the same list, and different numbers to different ones. So the numbers are right for the larger parts too, and in the end for all.
ways:
  - name: Texts with brackets
    time: O(n² log n)
    note: Easy to print and to check. For a long chain, the texts get far too long.
  - name: Numbers for shapes
    time: O(n log n)
    note: Always exact, because no two shapes can share a number.
  - name: Mixed random numbers
    time: O(n)
    note: Mix the 64-bit value of each part below and add them up. A sum has no order, so no sorting is needed. A mistake is possible, but extremely unlikely.
tips:
  - This idea of small numbers for large things works for many structures, like equal terms in a formula or equal folders on a disk.
  - Any fixed order is good enough for sorting. It must only be the same each time.
  - Two parts with the same number of birds can still have different shapes. The size alone is no key.
twists:
  - change: The parts below a bird have a fixed order from left to right.
    then: Leave out the sorting. The list in its given order is the key.
  - change: You compare two whole trees, and no point is marked as the top.
    then: Take the middle of each tree as the top. A tree has one or two middle points, so there are at most two tries.
  - change: The birds have colours, and these must match too.
    then: Put the colour at the front of the key.
practice:
  name: Tree Isomorphism I
  url: https://cses.fi/problemset/task/1700
bug:
  hints:
    - In the samples, all parts below a bird have the same shape.
    - One bird has a single bird on the left and a pair on the right. For another one, it is the other way around.
  broken: 'const key = parts[bird].join(" ")'
  fixed: 'const key = parts[bird].sort((one, other) => one - other).join(" ")'
  why: Without sorting, the key depends on the numbers of the birds. Then two equal shapes get different keys if their parts come in another order.
---
Above a bed hang `n` paper birds. Bird `1` hangs from the ceiling. Each other bird hangs on a string from a bird with a smaller number. Several birds can hang from the same one.

Each bird, together with all birds below it, is a *part*. So there are `n` parts, and some of them are only a single bird.

When the wind comes in, all strings turn. So it does not matter which bird hangs on the left and which one on the right. Two parts have the same shape if you can turn the strings so that they look the same.

How many different shapes do the parts have? And how many birds are in the largest part whose shape appears at least twice?

## Input

The first line has `n`. The second line has `n - 1` numbers, for the birds `2` to `n` in this order. Each one is the bird from which this bird hangs.

## Output

Print the number of different shapes and the number of birds in the largest part whose shape appears at least twice. If there is no such part, the second number is `0`.

## Limits

- `2 ≤ n ≤ 200,000`
