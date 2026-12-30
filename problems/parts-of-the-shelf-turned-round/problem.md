---
title: Parts of the shelf turned round
level: hard
topic: trees
added: 2026-12-30T18:30:00+06:00
summary: Books stand in a long row. Again and again, a part of the row is turned round. In which order do they stand at the end?
time: 3
memory: 256
samples: 2
notes:
  - After the first move, the row is 1, 4, 3, 2, 5. Then the first three places are turned round, and this gives 3, 4, 1, 2, 5.
  - The second move brings all books back to their old places.
hints:
  - Turning a part round moves many books, but most neighbours stay neighbours. Could you turn a whole group of books with a single note?
  - Keep the row in a tree. The order of the row is the walk through the tree from left to right. If each place knows how many books are below it, you can cut the row anywhere.
  - Cut the row into three parts. Put a note on the middle tree that says it is mirrored, and join the parts again. Carry a note out only when you walk through that place, by swapping its two sides and passing the note on.
quiz:
  options: [stacks, dynamic-programming, fenwick-trees]
  tell: >-
    The order itself changes all the time, and large parts change at once. You need a row that can be cut and joined quickly, and a tree without fixed keys can do this.
thinking:
  limits: >-
    There are up to 100,000 books and 100,000 moves. Turning a part book by book can take 50,000 swaps for each move, which makes 5,000,000,000 in total.
  slow: >-
    Do each move with two fingers that swap books from the outside to the inside. It is simple and right, but too slow for long parts.
  pattern: >-
    One move changes only two borders in the row. Everything inside is the same, only mirrored. So it is enough to write down that a part is mirrored and to look closer only where you must.
  build: >-
    Give each book a random rank. The book with the largest rank is the root, the books before it make the left side, and the books after it make the right side. This keeps the tree flat. Cutting after c books walks down one path and splits it. Joining two trees also walks down one path and takes the larger rank as the root. For each move, cut twice, change the note on the middle part and join twice.
  corners: >-
    A second note on the same part removes the first one, so change the note and do not only set it. Before you read the two sides of a place, carry out its note. A move can cover only one book or the whole row.
complexity:
  time: O((n + m) log n)
  space: O(n)
  why: Each cut and each join follows a path from the root, and with random ranks, such a path has about 2 log n places on average.
method:
  name: Row in a tree with notes (implicit treap)
  spot:
    - The order of a long row changes
    - Whole parts are moved or mirrored
    - Positions are used, not values
  steps:
    - Store the number of items below each place.
    - Write one function to cut and one to join.
    - Put a note on the root of the part instead of changing all items.
    - Carry out a note before you go deeper.
  why: >-
    The row is always the walk through the tree from left to right. Cutting and joining keep this order, because they only change links along one path. Mirroring a tree means swapping the two sides at each of its places. The note on a place says that this is still to be done for everything below it. When it is carried out, the sides are swapped and both children get the note, so the meaning stays the same. The ranks were chosen at random and never change, so the tree always has the shape of a random one, and its paths stay short.
ways:
  - name: Swap the books
    time: O(n × m)
    note: Good for testing. It is fine if the parts are short.
  - name: Pieces of the old row
    time: O((n + m) √m)
    note: Store the row as pieces with a direction, and write it out new after some hundred moves. It is easy to write in Python.
  - name: Tree with random ranks
    time: O((n + m) log n)
    note: The most flexible way. Sums or largest values of parts can be added.
tips:
  - Write cut and join first, and test them without any notes. Add the notes when these two work.
  - Give the empty tree the number 0 with the size 0. Then you never have to ask whether a child exists.
  - Always carry out the note as the first line of each function that looks at children. Most mistakes come from a forgotten line.
twists:
  - change: The part is taken out and put at the end of the row.
    then: Use the same two cuts, and join the three parts in another order.
  - change: You are also asked for the sum of the book prices in a part.
    then: Store the sum for each place, and update it together with the size.
  - change: All moves turn round a beginning of the row, and each one is shorter than the last.
    then: No tree is needed. Each place at the end of the row is fixed after one move, so work from the outside to the inside.
practice:
  name: Substring Reversals
  url: https://cses.fi/problemset/task/2073
bug:
  hints:
    - Everything is right as long as no part inside of a turned part is turned again.
    - A place already has a note, and it gets the same note a second time. What should it look like afterwards?
  broken: 'mirrored[left[book]] = 1'
  fixed: 'mirrored[left[book]] ^= 1'
  why: Two mirrored moves cancel each other. The broken line only sets the note. If the left side already has one, it should lose it, but it keeps it and is mirrored one time too often.
---
On a long shelf, there are `n` books with the numbers 1 to `n`. At the start, they stand in this order from left to right.

A bored librarian makes `m` moves. In each move, the librarian takes all books from place `a` to place `b`, turns this part of the row round and puts it back at the same places. So the book from place `a` is now at place `b`, the next one is just before it, and so on.

In which order do the books stand after all moves?

## Input

The first line has `n` and `m`. Each of the next `m` lines has two numbers `a` and `b`, the first and the last place of a part.

## Output

Print the numbers of the `n` books from left to right after the last move.

## Limits

- `1 ≤ n, m ≤ 100,000`
- `1 ≤ a ≤ b ≤ n`
