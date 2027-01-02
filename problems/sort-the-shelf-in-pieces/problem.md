---
title: Sort the shelf in pieces
level: medium
topic: stacks
added: 2027-01-02T07:14:00+06:00
summary: Cut a row into blocks so that sorting each block alone sorts everything. How many blocks are possible?
time: 1
memory: 256
samples: 2
notes:
  - The blocks are 2 and 1, then 3, then 4, and then 4 again. After sorting the first block, the whole row is sorted.
  - Each book is higher than the one after it, so nothing can be separated.
hints:
  - Where can you make a cut between two books? What must be true for all books on the left and all books on the right?
  - Suppose you know the best blocks for the books so far, and a new book comes. If it is at least as high as all others, it can be a block of its own. What happens if it is lower than some of them?
  - For each block, only its highest book matters. If the new book is lower than that, it must go into this block. What is the highest book of the block then?
quiz:
  options: [greedy, two-pointers, prefix-sums]
  tell: >-
    New items can swallow the newest groups, one after the other, and older groups stay as they are. Only the last group is ever looked at.
thinking:
  limits: >-
    There are up to 200,000 books. Comparing all books on the left with all on the right for each cut takes too long.
  slow: >-
    For each place between two books, find the highest book on the left and the lowest one on the right, and count the places where a cut is fine.
  pattern: >-
    Blocks that are finished have rising highest books. A low new book joins the last blocks into one, and this is what a stack can do.
  build: >-
    Keep a stack with one number for each block, its highest book. For a new book, remember its height as the highest one of a new block. As long as the top of the stack is higher than the new book, take it away and keep the larger number. Then put this number on the stack. At the end, the number of entries is the answer.
  corners: >-
    Books of equal height can be in different blocks, because their order does not matter. After joining, the highest book is the old one and not the new one. With one book, the answer is 1.
complexity:
  time: O(n)
  space: O(n)
  why: Each book is put on the stack once and taken away at most once.
method:
  name: Stack of blocks with their largest value
  spot:
    - A row is cut into as many blocks as possible
    - A new item can join the last blocks
    - Only one number for each block matters
  steps:
    - Start a new block for each item.
    - Join all blocks that do not fit any more.
    - Keep the largest value of the joined block.
    - Count the blocks at the end.
  why: >-
    A cut is fine exactly if no book on the left is higher than any book on the right. After the first books are done, the stack has all cuts that are fine for these books. Now a new book comes. A cut stays fine if the highest book to its left is not higher than the new one. The highest books of the blocks rise from the bottom to the top, and the highest one to the left of a cut is the highest one of the block just before it. So the cuts after blocks with a higher top book are lost, and these are the blocks at the end of the stack. All others stay. The joined block has the old highest book, because this one is higher than the new one. So the stack is right again, and the cuts in it are all cuts that are possible. Using all of them gives the most blocks.
ways:
  - name: Check each place
    time: O(n²)
    note: Compare the highest book on the left with the lowest one on the right. Good for testing.
  - name: Two walks
    time: O(n)
    note: First write down the lowest book from each place to the end. Then walk from the left with the highest book so far, and compare. Just as fast.
  - name: Stack
    time: O(n)
    note: One walk, and it works even if the books come one by one.
tips:
  - For a cut in a sorted row, compare the largest value on the left with the smallest one on the right.
  - If groups join only at the end, a stack is the right tool.
  - When groups join, think about which number describes the new group.
twists:
  - change: The heights are exactly the numbers from 1 to n.
    then: Then a cut after place i is fine if the largest of the first i numbers is i. No stack is needed.
  - change: At most one block should be sorted.
    then: Find the first and the last place where the row differs from the sorted one. Everything between them is the block.
  - change: Each block costs its length times the logarithm of its length, and the sum should be small.
    then: More blocks never cost more, so the same cuts are still best.
practice:
  name: Max Chunks To Make Sorted II
  url: https://leetcode.com/problems/max-chunks-to-make-sorted-ii/
bug:
  hints:
    - In the samples, no book comes after a block that has been joined and still has to go into it.
    - Try the heights 3, 1 and 2. All three must be in one block. What is on the stack after the first two books in the broken code?
  broken: 'blocks.push(height)'
  fixed: 'blocks.push(highest)'
  why: After joining, the highest book is still in the block. The broken line forgets it, so the next books seem to fit behind the block.
---
On a shelf, there are `n` books in a row, and you want to sort them by height, from low to high. But you only have a small table. So you cut the row into blocks of books next to each other. Then you take one block after the other, sort it on the table, and put it back into the same places.

After this, the whole shelf must be sorted.

The smaller the blocks, the easier the work. Into how many blocks can you cut the row at most?

## Input

The first line has `n`. The second line has the `n` heights from left to right.

## Output

Print the largest number of blocks.

## Limits

- `1 ≤ n ≤ 200,000`
- each height is from `1` to `1,000,000,000`
