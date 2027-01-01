---
title: One paper chain for many rooms
level: easy
topic: linked-lists
added: 2027-01-01T20:10:00+06:00
summary: Cut one long paper chain into k pieces that are as equal as possible. The longer pieces come first.
time: 1
memory: 256
samples: 2
notes:
  - Five rings for three rooms give pieces with 2, 2 and 1 rings. The chain is 4, 2, 5, 1, 3, so the pieces are 4 and 2, then 5 and 1, then 3.
  - There are only two rings for four rooms. The first two rooms get one ring each, and the others get nothing.
hints:
  - How many rings does each room get at least? How many rings are left over, and who gets them?
  - Once you know the length of a piece, walk along it. Which link must you cut at its end, and what must you remember before you cut it?
  - Before each room, count the rings and the rooms that are left. The next piece has as many rings as the rings divided by the rooms, rounded up.
quiz:
  options: [queues, two-pointers, greedy]
  tell: >-
    The items hang together by links, and nothing has to be moved. You only walk along the chain and cut some of the links.
thinking:
  limits: >-
    There are up to 200,000 rings and 200,000 rooms. One walk along the chain is enough.
  slow: >-
    Give out the rings one by one to find the lengths, and start from the front of the chain for each piece.
  pattern: >-
    The lengths are fixed by the two numbers n and k. After this, it is only careful walking and cutting.
  build: >-
    Start with n rings and k rooms. For each room, compute the length of its piece from the rings and rooms that are left. Note the first ring. Walk to the last ring of the piece. Remember the ring behind it, cut the link, and go on from there.
  corners: >-
    There can be more rooms than rings. Then the last rooms get nothing, and you must not cut a ring that does not exist. The last ring of every piece must have nothing behind it.
complexity:
  time: O(n + k)
  space: O(1)
  why: Each ring is passed once, and each room takes a few more steps.
method:
  name: Walk to the end of a part and cut
  spot:
    - A chain is divided into parts
    - The order stays the same
    - The sizes are known or easy to compute
  steps:
    - Compute the size of the next part.
    - Note its first item.
    - Walk to its last item.
    - Remember the item behind it, then cut.
  why: >-
    Let r rings and p rooms be left. In a fair plan, the sizes differ by at most one, and the first one is a largest one. So the first size is r divided by p, rounded up. After this piece, the rest of the plan is again a fair plan for the rings and rooms that are left. So the same rule gives every size. Since the walk never leaves the chain before a piece is complete, each piece has exactly this size and the old order.
ways:
  - name: Copy the chain into a list
    time: O(n + k)
    note: Cut the list by places and write the links new. This needs room for the whole chain.
  - name: Size and number of longer pieces
    time: O(n + k)
    note: The first n modulo k rooms get one ring more than the others. This is the same plan, written in another way.
  - name: Size from what is left
    time: O(n + k)
    note: One short rule that also works when rings run out.
tips:
  - To divide fairly without special cases, always divide what is left by the number of parts that are left.
  - Read the next item before you cut. After the cut, you cannot find it any more.
  - Use 0 as an item that does not exist and points to itself. Then an empty part needs no extra check.
twists:
  - change: Each room needs a given number of rings.
    then: Walk in the same way, but read the size from the list.
  - change: The pieces should be given out from the back.
    then: First compute the sizes from the front, then take them in reverse order while you walk.
  - change: The length of the chain is not known.
    then: Walk along it once to count the rings, and then cut it in a second walk.
practice:
  name: Split Linked List in Parts
  url: https://leetcode.com/problems/split-linked-list-in-parts/
bug:
  hints:
    - In the samples, at most the last room with rings has a shorter piece.
    - Try 7 rings for 3 rooms. What sizes are fair? What sizes does the broken code choose?
  broken: 'const size = Math.ceil(n / k)'
  fixed: 'const size = Math.ceil(left / (k - room))'
  why: The size must be computed again for each room from the rings that are left. The broken line gives every room the largest size until the chain is used up.
---
For a party, you have one long paper chain with `n` rings. The rings have numbers from `1` to `n`, in any order along the chain. You want to decorate `k` rooms with it.

So you cut the chain into `k` pieces, one after the other from the front. The numbers of rings in two pieces may differ by at most one, and no piece may be longer than a piece before it. If there are not enough rings, some pieces are empty.

Print the first ring of each piece and the links after cutting.

## Input

The first line has `n`, `k` and the number of the first ring. The second line has `n` numbers. Number `i` says which ring comes after ring `i`, or `0` if there is none.

## Output

Print `k` numbers on the first line: the first ring of each piece, or `0` for an empty piece. On the second line, print `n` numbers in the same form as in the input: which ring comes after ring `1`, after ring `2`, and so on.

## Limits

- `1 ≤ n ≤ 200,000` and `1 ≤ k ≤ 200,000`
- all rings are in the chain
