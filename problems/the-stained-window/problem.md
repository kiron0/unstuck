---
title: The stained window
level: medium
topic: union-find
added: 2026-12-30T10:20:00+06:00
summary: Dark lines cut a window from corner to corner. How many pieces of glass are there, and how large is the largest?
time: 1
memory: 256
samples: 2
notes:
  - The two lines on the right cut off a corner with an area of 4 half squares. The line on the left ends inside the window and cuts off nothing, so the other piece has an area of 8.
  - Three lines cut the strip into four pieces. The two at the ends have an area of 1, and the two in the middle have an area of 2.
hints:
  - A line can cut a square into two halves. Which halves of two squares next to each other are always in the same piece?
  - Two squares share one side. The half on the left of this side and the half on the right of it touch there, so they belong together. It does not matter how the lines run.
  - Give each square two halves, or only one if it has no line. Go through all inner sides and join the two halves at each side. Count down when two groups become one, and add up their areas.
quiz:
  options: [binary-search, two-pointers, games]
  tell: >-
    You only learn which neighbours belong together, and in the end you want the number of groups and their sizes. That is what a structure for joining groups is made for.
thinking:
  limits: >-
    There are up to 250,000 squares, so there are up to 500,000 halves and about 500,000 inner sides. A few steps for each side are fine.
  slow: >-
    Paint the window on a much finer grid, with at least three dots for each side of a square, and flood each piece. That works, but it needs nine dots for each square.
  pattern: >-
    The pieces are groups of halves that touch each other. So it is a question about groups, and only the sides between squares matter.
  build: >-
    Number the halves of each square so that the half with the upper side is 0. The other half is 1. For "/" the left side is in half 0, and for "\" the right side is. Without a line, all sides are in half 0, and this half has an area of 2. For each square, join the half at its right side with the left half of the next square, and the half at its lower side with the upper half of the square below. Start with the number of all halves and take 1 away for each real join.
  corners: >-
    Two halves can already be in the same group. Then nothing may change, neither the number of pieces nor the area. A line that ends inside the window cuts off nothing. Lines can also form a closed shape in the middle that does not touch the frame.
complexity:
  time: O(r × c)
  space: O(r × c)
  why: Each square has at most two sides to look at, and each join takes almost constant time.
method:
  name: Join what touches
  spot:
    - You know pairs that belong together
    - The number of groups or their sizes are asked
    - The parts are small and have a simple shape
  steps:
    - Cut everything into parts that are never divided.
    - Go through all places where two parts touch.
    - Join their groups if they differ.
    - Keep the number and the sizes up to date.
  why: >-
    No line runs through a half, so each half lies in one piece. Each line runs only from corner to corner, so no line lies on a side between two squares, and both halves at such a side are in the same piece. The other way round, if you can move from one half to another without crossing a line, you pass only such sides, or a corner that you can go around a little. So two halves are in the same piece exactly if a chain of joined halves leads from one to the other.
ways:
  - name: Finer grid and flooding
    time: O(9 × r × c)
    note: Paint each line as three dots. It needs no thinking about halves, but much more memory.
  - name: Halves and joined groups
    time: O(r × c)
    note: Two halves for each square are enough.
  - name: Count corners
    time: O(r × c)
    note: Join the corner points along the lines, with all points of the frame in one group. Each line that closes a loop adds one piece. This is short, but it does not give the areas.
tips:
  - Draw one square of each kind and write the number of the half on all four sides. After that, the code is easy.
  - Many books use four triangles for each square. Two halves need less memory, because two of the triangles always belong together.
  - When you type a backslash in code, you often need two of them.
twists:
  - change: The window is a tube, so the right edge touches the left edge.
    then: Join the right half of the last square in each row with the left half of the first one too.
  - change: The lines are added one after another, and you want the number of pieces each time.
    then: Join the corner points along the lines. A new line adds a piece exactly when both ends are already in the same group.
  - change: Each piece gets a colour, and pieces that touch along a line must differ.
    then: Two colours are enough if all lines run from frame to frame. In general, check it with a search in the graph of the pieces.
practice:
  name: Regions Cut By Slashes
  url: https://leetcode.com/problems/regions-cut-by-slashes/
bug:
  hints:
    - In the samples, no two halves that are already in the same group are joined again.
    - Take four squares without any line. The last side joins two halves of the same group. What happens then?
  broken: 'if (one === other) return'
  fixed: 'if (top === root) return'
  why: The broken line compares the two halves and not their groups. If two different halves are already in the same group, the group is joined with itself. Then a piece is missing, and the area is counted twice.
---
An old window is made of `r` rows with `c` squares of glass each. Dark lines run across some of the squares, always from one corner to the opposite one. Where lines meet, they cut the glass into pieces. The joints between the squares themselves cannot be seen and do not cut anything.

Each piece should get its own colour. How many pieces are there, and how large is the largest one?

## Input

The first line has `r` and `c`. Each of the next `r` lines has `c` signs. A `/` is a line from the lower left corner to the upper right one, a `\` is a line from the upper left corner to the lower right one, and a `.` is a square without a line.

## Output

Print the number of pieces and the area of the largest piece. Measure the area in half squares, so a square without a line has an area of `2`.

## Limits

- `1 ≤ r, c ≤ 500`
