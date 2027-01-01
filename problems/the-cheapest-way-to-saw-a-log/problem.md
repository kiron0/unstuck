---
title: The cheapest way to saw a log
level: hard
topic: dynamic-programming
added: 2027-01-01T11:23:00+06:00
summary: Each cut costs as much as the length of the piece on the saw. In which order should all the cuts be made?
time: 3
memory: 256
samples: 2
notes:
  - Cut at 6 first for 10. Then cut the left piece at 2 for 6. The total is 16. The other order costs 10 + 8 = 18.
  - There is only one cut, and the whole log of 7 is on the saw.
hints:
  - After the first cut, there are two separate pieces. What do you have to know about them?
  - For each piece between two marks, save the lowest cost to finish it. Try each mark inside as the first cut. How many steps is this for 1,500 marks?
  - It is about 600,000,000 steps, which is too slow for some languages. But the best first cut moves only in one direction when the piece grows. So look only between the best cuts of the two pieces that are shorter by one part.
quiz:
  options: [greedy, binary-search, heaps]
  tell: >-
    A stretch is cut into two stretches of the same kind, and the best place for the cut is not known. So solve all short stretches first.
thinking:
  limits: >-
    There are up to 1,500 marks, so there are about 1,100,000 stretches between two marks. Trying each cut inside makes about 560,000,000 steps. With the smaller range for the best cut, only some millions are left.
  slow: >-
    Try all orders of the cuts. With 1,500 marks, this is impossible.
  pattern: >-
    The cost of the first cut is always the length of the piece, wherever you cut. So only the sum for the two parts matters. If a piece gets longer on the right, its best cut can stay or move to the right, but never to the left. The same is true in the other direction.
  build: >-
    Add both ends of the log to the marks. For a piece between two marks with one mark inside, the cost is its length. Then go through longer and longer pieces. The best cut of the piece from a to b lies between the best cut of a to b - 1 and the best cut of a + 1 to b. Try only these, and save both the cost and the best cut.
  corners: >-
    Pieces without a mark inside cost nothing. The parts can have very different lengths, and then the best first cut is often far from the middle. The result can be larger than 2^31, so use 64-bit numbers in C++.
complexity:
  time: O(n²)
  space: O(n²)
  why: All pieces with the same number of parts share their search ranges. These ranges touch only at their ends, so together they need about n steps.
method:
  name: Best cut between two known best cuts (Knuth)
  spot:
    - A stretch is split into two smaller stretches
    - The price depends only on the whole stretch
    - A longer stretch never has a lower price
  steps:
    - Solve the shortest stretches first.
    - Save the best cut for each stretch.
    - Take the best cuts of both shorter stretches as borders.
    - Try only the cuts between these borders.
  why: >-
    The plain table is right, because the first cut splits the work into two parts that do not influence each other. The trick needs one more fact. The price of a piece is its length, and lengths have a nice property. If two pieces overlap, the lengths of both together are the same as the lengths of their shared part and of the part that covers both. Donald Knuth showed that under this condition, the best cut never moves to the left when a piece gets one more part on the right, and never to the right when it gets one more on the left. So the best cut of a to b lies between the two known ones. For all pieces with the same number of parts, the end of one range is the start of the next one. So all these ranges together are not longer than about two walks over the log.
ways:
  - name: Try all orders
    time: O(n!)
    note: Hopeless for more than about ten marks.
  - name: Table with all cuts
    time: O(n³)
    note: Simple and good for testing, and fast enough for some hundred marks.
  - name: Table with borders
    time: O(n²)
    note: The same table, but each stretch tries only a few cuts.
  - name: Join parts from the left
    time: O(n log n)
    note: Seen backwards, neighbouring parts are glued together, and the price is their length. For this special price, there is a method with a good order of joining, by Garsia and Wachs.
tips:
  - First write the slow table. Then add the borders, and compare the results of both.
  - Use this trick only if the price fits the rule. Test it with small random cases first.
  - Save the table in one flat list. This is much faster than a list of lists.
twists:
  - change: You may glue any two parts together, not only neighbours.
    then: Then the order does not matter, and you always join the two shortest parts. That is the method of Huffman.
  - change: The price of a cut is the longer one of the two new pieces.
    then: The price depends on the cut now, so the plain table is needed. Check carefully if a faster way is still right.
  - change: Two people saw at the same time, and the total time counts.
    then: After a cut, the two parts run side by side. Use the larger one of both times in place of the sum.
practice:
  name: Breaking String
  url: https://www.spoj.com/problems/BRKSTRNG/
bug:
  hints:
    - In the samples, there are at most two marks.
    - Four short parts are followed by a very long one. Where is the best first cut, and how far is it from the best cut of the short parts alone?
  broken: 'const last = first + 1'
  fixed: 'const last = best[(from + 1) * size + to]'
  why: When a piece gets longer, its best cut can jump over many marks at once. Only the best cut of the other shorter piece is a safe border.
---
A sawmill has a log of length `l`. There are `n` marks on it, and the log has to be cut at every mark.

Before each cut, a worker has to push the whole piece onto the saw. This is hard work, so a cut costs as much as the length of this piece. After the cut, both new pieces lie on the floor again, and the next cut can be made on any piece.

The cuts can be made in any order, and the total cost depends on it. What is the lowest total cost to make all cuts?

## Input

The first line has `l` and `n`. The second line has `n` numbers, the distances of the marks from the left end. They are sorted from small to large.

## Output

Print the lowest total cost.

## Limits

- `2 ≤ l ≤ 1,000,000,000`
- `1 ≤ n ≤ 1,500`
- all marks are different and lie between the two ends
