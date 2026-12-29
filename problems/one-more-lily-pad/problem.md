---
title: One more lily pad
level: medium
topic: union-find
added: 2026-12-30T01:20:00+06:00
summary: A frog walks over lily pads that touch each other. Where should one more pad grow to give it the most room?
time: 2
memory: 256
samples: 2
notes:
  - A pad in the gap of the first row joins the field on the left with the one on the right. This gives 2 + 3 + 1 pads, and no other place is as good.
  - There is no free square, so no pad can grow. The frog keeps all four pads.
hints:
  - Look at one free square. Which fields does a new pad there touch? How large is the new field then?
  - You need the sizes of the fields again and again. Can you compute all of them once, before you look at the free squares?
  - Give each field a name and a size. For a free square, collect the fields of its four neighbours, but each field only once. Add up their sizes and 1.
quiz:
  options: [heaps, strings, dynamic-programming]
  tell: >-
    Squares form groups, and one change can join several groups. You only need to know who belongs together and how large each group is.
thinking:
  limits: >-
    The pond has up to 250,000 squares. If you search again for each free square, this takes billions of steps.
  slow: >-
    Let a pad grow on each free square, one after another, and measure the field around it each time.
  pattern: >-
    The fields never change while you try the free squares. So group all pads once, and then each free square only has to ask its four neighbours.
  build: >-
    Join each pad with the pads to its right and below it, and count the size of each group. For each free square, collect the groups of the neighbours that have pads. Remove double ones, and add up the sizes and 1. Keep the largest result, and count how often it appears.
  corners: >-
    The same field can touch a free square from two or more sides, and it counts only once. If there is no free square, the answer is the largest field, and that is the whole pond. If there are no pads at all, each square gives 1.
complexity:
  time: O(R × C)
  space: O(R × C)
  why: Each square is joined with at most two others and asked by at most four neighbours. The groups of a union-find need almost constant time.
method:
  name: Group once, then ask the borders
  spot:
    - A grid has connected areas
    - One square may be changed, and you want the best one
    - A new search for each square is too slow
  steps:
    - Give each area a name and a size.
    - For each square, collect the names around it.
    - Remove double names.
    - Add up the sizes and the square itself.
  why: >-
    A new pad is connected with exactly the pads on its four sides, and through them with their whole fields. Two pads that were in different fields before can only come together through the new one. So the new field has the new pad and all pads of these fields, and nothing else. Different fields share no pads, so their sizes can be added, as long as no field is counted twice.
ways:
  - name: Search again for each square
    time: O((R × C)²)
    note: Good for checking and for ponds up to about 40 by 40.
  - name: Fill each field once
    time: O(R × C)
    note: A search in depth or in waves gives each pad the number of its field.
  - name: Union-find
    time: O(R × C)
    note: Just as fast, and it also works if pads grow one after another.
tips:
  - Number the squares as row × C + column. Then a group is described by a single number.
  - Large fields break recursion. Use a queue, a stack of your own or union-find.
  - Test with a ring of pads and a hole in the middle. The hole touches the same field four times.
twists:
  - change: Pads grow one after another, and you want the largest field after each step.
    then: Union-find does this directly. Join each new pad with its neighbours.
  - change: Two pads can grow.
    then: They can be next to each other or far apart, so try pairs of squares that are close to each other, and treat the rest separately.
  - change: The frog can also jump diagonally.
    then: Each square has eight neighbours. The rest stays the same.
practice:
  name: Making A Large Island
  url: https://leetcode.com/problems/making-a-large-island/
bug:
  hints:
    - In the samples, each free square touches a field from one side only.
    - A field has the shape of a horseshoe. What happens in the middle of it?
  broken: 'const fields = pads(square).map(find)'
  fixed: 'const fields = new Set(pads(square).map(find))'
  why: The broken line counts a field once for each side on which it touches the free square. A horseshoe would be counted two or three times.
---
A pond is a grid of squares with `R` rows and `C` columns. On some squares, there is a lily pad. A frog can step from a pad to the next one if their squares share a side. All pads that it can reach in this way are one field.

Tonight, one more pad will grow on a free square, and the frog can choose where. It wants the field with the new pad to be as large as possible.

How many pads will this field have, and how many free squares are equally good for it?

## Input

The first line has `R` and `C`. Each of the next `R` lines describes one row. An `o` is a lily pad, and a `.` is a free square.

## Output

Print the largest number of pads in the field with the new pad, and the number of squares where it can grow for this result. If there is no free square, print the number of all pads and `0`.

## Limits

- `1 ≤ R, C ≤ 500`
