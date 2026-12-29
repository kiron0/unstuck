---
title: First coat
level: medium
topic: union-find
added: 2026-12-29T00:20:00+06:00
summary: Painters only paint boards that are still bare. Find out who painted each board of a long fence.
time: 2
memory: 256
samples: 2
notes:
  - The second painter starts at board 1 and finds boards 3 and 4 painted already. The third painter gets board 6 only, because board 5 has its paint.
  - Nobody comes to board 1. The second painter finds only board 4 bare.
hints:
  - Go through the painters one by one. Which boards does each of them look at for nothing?
  - A board changes only once. After that, everyone who comes to it moves on to the next bare board. Can you remember where that is?
  - Let every board point to itself while it is bare, and to its right neighbour once it is painted. Follow the pointers to find the next bare board, and shorten the way each time.
quiz:
  options: [greedy, segment-trees, stacks]
  tell: >-
    Things disappear for good, and you keep asking for the next one that is still there. Painted boards grow together into blocks, and a block only needs to know its right end. That is union-find on a line.
thinking:
  limits: >-
    200,000 boards and 200,000 painters. If every painter looks at every board of the stretch, that can be 40 billion looks. But only 200,000 boards can be painted in total.
  slow: >-
    For each painter, walk over the whole stretch and paint what is bare. When 100 painters get the same long stretch, 99 of them walk over a finished fence.
  pattern: >-
    Count what really happens: each board gets paint at most once. So all the painting together is cheap. Only the walking over painted boards is expensive. Painted boards lie in blocks, and nobody needs to see the inside of a block again.
  build: >-
    Give each board a pointer `next`. A bare board points to itself. When it is painted, it points to the board on its right. To find the first bare board from some place on, follow the pointers until a board points to itself. On the way, let the pointers skip ahead.
  corners: >-
    Add one more board behind the end that is never painted, so the search always stops. A painter may start on a painted board, so search before the first stroke as well. Boards that nobody reaches get a `0`.
complexity:
  time: O((n + q) log n)
  space: O(n)
  why: Each board is painted once, and the search for the next bare board takes a few steps on average.
method:
  name: Jump over what is done
  spot:
    - Items are removed or finished, and never come back
    - You often need the next item that is still open
    - The questions are about stretches of a line
  steps:
    - Let each item point to itself, and add one item behind the end.
    - To find the next open item, follow the pointers until one points to itself.
    - Shorten the path while you walk.
    - When an item is finished, let it point to its right neighbour.
  why: >-
    Between an item and the target of its pointer, everything is finished. This is true at the start, and both steps keep it true. So the search never jumps over an open item. Each finished item costs one change, and shortening the paths keeps the walks short.
ways:
  - name: Walk over every stretch
    time: O(n × q)
    note: Fine up to about 10,000 of each.
  - name: A sorted set of bare boards
    time: O((n + q) log n)
    note: Short in C++. Search for the first one, then erase.
  - name: Pointers to the next bare board
    time: O((n + q) log n)
    note: One array and a few lines. Usually the fastest.
  - name: Backwards with a segment tree
    time: O(n + q log n)
    note: The last coat in reverse order is the first coat. More code.
tips:
  - Look for things that happen only once. If each item is finished once, a loop inside a loop can still be fast.
  - The extra item behind the end saves a check in every loop.
  - For blocks that grow to both sides, keep the left end as well, or join real groups.
twists:
  - change: The last painter wins, and paints over everything
    then: Go through the painters from last to first. Then the first one to reach a board wins again.
  - change: How many boards did each painter paint?
    then: Count the strokes in the inner loop. Nothing else changes.
  - change: Paint can be washed off again
    then: The pointers cannot go back. Use a sorted set of bare boards, or a segment tree.
practice:
  name: Knight Tournament
  url: https://codeforces.com/problemset/problem/356/A
bug:
  hints:
    - In the samples, each painter starts on a bare board. What if the first board has paint already?
    - Compare the start of the loop with its step from one board to the next.
  broken: for (let board = from; board <= to; board = find(board + 1)) {
  fixed: for (let board = find(from); board <= to; board = find(board + 1)) {
  why: The broken line paints the first board of the stretch without a look. If it had paint before, the new painter takes it over.
---
A fence has `n` boards, numbered from `1` to `n`. One after another, `q` painters come by. Painter `i` walks from board `l` to board `r` and paints every board on the way that is still bare. Boards with paint are left as they are.

Find the painter of each board.

## Input

The first line has `n` and `q`. Each of the next `q` lines has `l` and `r` for one painter, in the order in which they come.

## Output

Print `n` numbers on one line: the painter of each board, or `0` if the board stays bare.

## Limits

- `1 ≤ n, q ≤ 200,000`
- `1 ≤ l ≤ r ≤ n`
