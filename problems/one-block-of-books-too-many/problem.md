---
title: One block of books too many
level: medium
topic: two-pointers
added: 2027-01-01T05:22:00+06:00
summary: Take out one block of books that stand together, as small as possible, so that the rest gets no smaller to the right.
time: 2
memory: 256
samples: 2
notes:
  - Without the books 9 and 3, the row is 2, 4, 5, 6. One book is not enough.
  - The row is already in order, so no book has to go.
hints:
  - After the block is gone, a beginning and an end of the row are left. What must be true within each of them, and where they meet?
  - The beginning must be in order, and so must the end. Find the longest ordered end first. If you keep one book more at the beginning, in which direction does the start of the best end move?
  - It only moves to the right. So use two fingers. For each beginning that is in order, move the right finger until its book is at least as tall as the last book of the beginning. The books between the fingers are the block.
quiz:
  options: [binary-search, stacks, greedy]
  tell: >-
    Two borders in the same row belong together, and if one of them moves to the right, the other one never moves to the left.
thinking:
  limits: >-
    There are up to 200,000 books. There are about 20,000,000,000 blocks, so you cannot test each one. Each finger may walk through the row only once.
  slow: >-
    Try each block, and check if the rest is in order.
  pattern: >-
    Only two kinds of mistakes are possible. One of the two parts is not in order, or they do not fit together. The first kind gives fixed limits for both borders. For the second kind, a longer beginning ends with a taller book, so it needs a later start of the end.
  build: >-
    Go from the right as long as the row is in order, and call this place right. If right is the first place, print 0. The first candidate is to take out everything before right. Then go from the left as long as the row is in order. For each last book on the left, move right on while its book is smaller. The candidate is the number of books in between.
  corners: >-
    The whole row can be in order already. The best choice may keep nothing from the beginning, or nothing from the end. Equal heights next to each other are fine. If the row falls all the way, only one book is left.
complexity:
  time: O(n)
  space: O(1)
  why: Each finger only moves to the right, and one walk finds the ordered end.
method:
  name: Keep a beginning and an end
  spot:
    - One block in the middle is removed
    - The rest must be in order
    - The block should be as small as possible
  steps:
    - Find the longest end that is in order.
    - Try to keep nothing from the beginning.
    - Make the beginning longer, as long as it is in order.
    - Each time, move the start of the end until it fits.
  why: >-
    What is left always consists of a beginning and an end of the row, and one of them can be empty. Both must be in order. So the beginning may not go past the first place where the row falls, and the end may not start before the last such place. For a given beginning with the last height h, the end is best if it starts as early as possible, at the first allowed book with at least the height h. The right finger stops exactly there. If the beginning gets longer, h does not get smaller, so all books that were too small before are still too small. That is why the finger never has to go back. The case with an empty beginning is tried at the start, and the case with an empty end appears when the right finger leaves the row. So all good choices are looked at.
ways:
  - name: Try all blocks
    time: O(n³)
    note: Good for testing.
  - name: Halve the end
    time: O(n × log n)
    note: The end is in order. So for each beginning, you can find the first book that fits by binary search.
  - name: Two fingers
    time: O(n)
    note: Fast and short.
tips:
  - If something is removed from the middle, think about what is left, the beginning and the end.
  - Handle the case "keep nothing on the left" on its own, before the loop. It is easy to forget.
  - Two fingers work here because both parts are in order. Ask for such a reason each time.
twists:
  - change: The rest has to get taller from book to book, without equal ones.
    then: Change all comparisons. Equal neighbours are now a mistake, also where the two parts meet.
  - change: You may take out any books, not only a block.
    then: Then you look for the longest choice that does not fall. This is a different problem, with a list of best ends and halving.
  - change: You want to know how many blocks work.
    then: For each beginning, all ends from the right finger on are fine. Add up their number.
practice:
  name: Shortest Subarray to be Removed to Make Array Sorted
  url: https://leetcode.com/problems/shortest-subarray-to-be-removed-to-make-array-sorted/
bug:
  hints:
    - In the samples, it is always fine to keep the first book.
    - The first book is the tallest one, and all others are in order. Which block should go?
  broken: 'let fewest = n - 1'
  fixed: 'let fewest = right'
  why: The loop always keeps at least the first book. The broken line forgets the choice in which everything before the ordered end is taken out.
---
There are `n` books in a row on a shelf, and you know their heights. It would look nice if no book was smaller than the book to its left.

You have only one free hand, and no time to sort. So you take out one block of books that stand next to each other, and push the rest together. The order of the other books stays the same.

How many books do you have to take out at least?

## Input

The first line has `n`. The second line has `n` numbers, the heights from left to right.

## Output

Print the smallest number of books in the block. Print `0` if the row is already fine.

## Limits

- `1 ≤ n ≤ 200,000`
- each height is from `1` to `1,000,000,000`
