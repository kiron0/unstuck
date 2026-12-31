---
title: The first missing sticker
level: hard
topic: segment-trees
added: 2026-12-31T09:20:00+06:00
summary: Children cut pieces from a long strip of numbered stickers. For each piece, find the smallest number that is missing.
time: 3
memory: 512
samples: 2
notes:
  - The first piece has the stickers 1, 3, 1 and 2, so 4 is missing. The second piece has only 3 and 1.
  - Nobody has a sticker with the number 1.
hints:
  - Suppose that all pieces end at the same place. For each number, what is the only thing that you need to know about it?
  - Only the last place where it appears before this end. If this place is before the start of the piece, the number is missing. So you look for the smallest number whose last place is before the start.
  - Handle the pieces sorted by their end, and move the end to the right step by step. Keep the last place of each number in a tree that stores the smallest value of each block. Then walk down, and go to the left half whenever it has a value before the start.
quiz:
  options: [hashing, binary-search, fenwick-trees]
  tell: >-
    You look for the first entry in a list that is smaller than some limit, and the list changes all the time. A tree of blocks can lead you there from the top.
thinking:
  limits: >-
    There are up to 100,000 stickers and 100,000 pieces. If you mark all numbers of each piece, this takes up to 10,000,000,000 steps. Each piece should take about 17 steps.
  slow: >-
    For each piece, put all its numbers into a set, and then try 1, 2, 3 and so on. This works for a few thousand stickers.
  pattern: >-
    A number is in the piece from a to b exactly if its last place up to b is at least a. So for a fixed end, one list of last places answers the question for every start.
  build: >-
    Sort the pieces by their end. Walk along the strip, and store for each number the place where you saw it last, with 0 for never. Keep these places in a tree where each block knows the smallest place in it. When you reach the end of a piece, start at the top. If the left half has a place before the start of the piece, go there, because the smaller numbers are on the left. Otherwise, go to the right. The number where you arrive is the answer.
  corners: >-
    A piece with s stickers misses a number of at most s + 1. So numbers larger than n can be ignored, and the tree needs n + 1 numbers, because all from 1 to n can be there. The last of them is never seen, so there is always an answer. A sticker exactly at the start belongs to the piece.
complexity:
  time: O((n + q) log n)
  space: O(n + q)
  why: Each sticker changes one leaf and the blocks above it, and each piece takes one walk from the top to a leaf.
method:
  name: Last places in a tree, questions sorted by end
  spot:
    - Questions about which values are in a range
    - All questions are known before
    - The first value with some property is wanted
  steps:
    - Sort the questions by their right end.
    - Store the last place of each value.
    - Keep the smallest place for each block.
    - Walk down to the first block that fits.
  why: >-
    When the walk along the strip is at b, the tree holds the last place up to b for each number. A number is missing in the piece exactly if this place is before a. In the tree, a block has a missing number exactly if its smallest place is before a. At the top, this is true, because the number n + 1 is never seen. On the way down, you always go to the left half if it has a missing number. If not, the first missing number must be in the right half. So you never skip a missing number, and the leaf where you arrive is the smallest one.
ways:
  - name: Set for each piece
    time: O(n × q)
    note: Follows the story. Good for testing.
  - name: Questions in blocks (order of Mo)
    time: O(n × √q)
    note: Keep counts for all numbers, and also count for each group of about 300 numbers how many are there.
  - name: Last places in a tree
    time: O((n + q) log n)
    note: Short, and each question is one walk.
tips:
  - For questions about different values in a range, the last place of each value is often all you need.
  - If the questions must be answered at once, keep one version of the tree for each end (persistent tree).
  - To find the first fitting entry, do not search by halving over the whole tree again and again. One walk from the top is enough.
twists:
  - change: You want the smallest missing number that is at least m.
    then: Start the walk at m, and first go up until a block to the right has a missing number.
  - change: Stickers can be replaced between the questions.
    then: The order by the end is not possible any more. Split the changes and questions into blocks by time.
  - change: Count how many different numbers are in the piece.
    then: Mark only the last place of each number, and count the marks from a on in a Fenwick tree.
practice:
  name: Complicated Computations
  url: https://codeforces.com/problemset/problem/1436/E
bug:
  hints:
    - In the samples, the first sticker of a piece either appears again later, or it is larger than the answer.
    - The piece starts with the only sticker for 2. Is 2 missing?
  broken: 'node = 2 * node + (last[2 * node] <= from ? 0 : 1)'
  fixed: 'node = 2 * node + (last[2 * node] < from ? 0 : 1)'
  why: The piece begins at the place from, and the sticker there belongs to it. The broken line treats a number that was last seen exactly at this place as missing.
---
A kindergarten has a long strip with `n` stickers. Each sticker shows a number.

Each child imagines a piece of the strip, from place `a` to place `b`, and looks at the stickers on it. The child wants to collect the numbers 1, 2, 3 and so on. So the question is, which is the smallest of these numbers that is not on the piece?

Find the answer for each child. The strip is never really cut.

## Input

The first line has `n` and `q`, the number of children. The second line has the `n` numbers on the stickers. Each of the next `q` lines has the numbers `a` and `b` of one piece.

## Output

For each child, print the smallest missing number, which is at least 1, on its own line.

## Limits

- `1 ≤ n, q ≤ 100,000`
- each sticker shows a number from `1` to `1,000,000,000`
- `1 ≤ a ≤ b ≤ n`
