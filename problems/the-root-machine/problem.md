---
title: The root machine
level: hard
topic: segment-trees
added: 2026-12-31T10:20:00+06:00
summary: A machine rolls over a row of cards and replaces each number by its square root. Answer questions about sums.
time: 2
memory: 256
samples: 2
notes:
  - At first, the sum is 100 + 9 + 30 = 139. The machine turns the cards 2 and 3 into 3 and 5, so the sum of the first three is 108.
  - The roots of 50 and 26 are a bit more than 7 and 5. So the cards become 7 and 5.
hints:
  - You cannot get the sum of the roots from the sum of the numbers. So each card has to be changed alone. But how often can a card really change?
  - Even 10,000,000,000 becomes 1 after 6 rounds, and a 1 stays a 1. So most of the work of the machine has no effect. How can you skip it?
  - Keep the sums of blocks in a tree. If the sum of a block is equal to its number of cards, all cards in it are 1, and the machine can skip the block. Otherwise, go down to the single cards.
quiz:
  options: [fenwick-trees, prefix-sums, union-find]
  tell: >-
    There are changes on stretches and sums of stretches. The change cannot be noted for a whole block, but a block can tell you when nothing in it can change any more.
thinking:
  limits: >-
    There are up to 100,000 cards and 100,000 steps. If the machine really visits each card, this takes up to 10,000,000,000 steps. But all cards together can change at most 600,000 times.
  slow: >-
    Change each card in the stretch, and add up all cards for each question. This works for a few thousand cards.
  pattern: >-
    Square roots make numbers small very fast, 10,000,000,000 becomes 100,000, then 316, 17, 4, 2 and 1. So the total number of real changes is small, whatever the steps are. You only need a quick way to find the cards that can still change.
  build: >-
    Build a tree where each block knows the sum of its cards. When the machine rolls over a stretch, walk down from the top. Turn back at blocks outside the stretch, and at blocks whose sum is equal to their number of cards. At a single card, replace the number by its root. On the way back, add up the two halves again. A question is an ordinary sum over the blocks in the stretch.
  corners: >-
    The test for a finished block works only because no number is smaller than 1. The largest sum is 1,000,000,000,000,000, which is too large for 32 bits but exact in a double. Always round down, and check that your root is right for large squares and for numbers just below them.
complexity:
  time: O((n × r + q) log n)
  space: O(n)
  why: Here r is the number of rounds until a card is 1, at most 6. Each real change costs one way down the tree, and each step costs one more for the border of its stretch.
method:
  name: Skip blocks that are finished
  spot:
    - A change that cannot be noted for a whole block
    - Each item can really change only a few times
    - Changes on stretches and questions about stretches
  steps:
    - Count how often one item can change.
    - Find a test for blocks that are finished.
    - Go down to single items elsewhere.
    - Rebuild the sums on the way back.
  why: >-
    Whenever the walk goes below a block that is completely inside the stretch, there is a card in it that is larger than 1, and this card gets smaller. So you can charge the steps on this way to a real change. Each card has at most 6 changes, and each one pays for at most about 17 blocks above it. The other visited blocks are only partly in the stretch, and there are at most two of them on each level. A skipped block has only ones, so it would not have changed anyway. So all sums are right, and the total work is small.
ways:
  - name: Change each card
    time: O(n × q)
    note: Follows the story. Good for testing.
  - name: Next open card and a Fenwick tree
    time: O((n × r + q) log n)
    note: Jump from one card above 1 to the next one with union-find, and update a Fenwick tree for the sums.
  - name: Tree that skips finished blocks
    time: O((n × r + q) log n)
    note: One tree does both, and the test for skipping is one comparison.
tips:
  - If a change looks too expensive, ask how often it can really happen. Often there is a limit for the whole program, and not for each step.
  - The same idea works for remainders. If x is at least m, the remainder of x is less than half of x, so this can happen only about 40 times. There, a block needs its largest value.
  - Computers may round square roots. Below about 4,000,000,000,000,000, the root of a double, rounded down, is always right.
twists:
  - change: There can also be cards with the number 0.
    then: Then a sum equal to the number of cards proves nothing. Store the largest card of each block, and skip a block if it is at most 1.
  - change: A step can also set one card to a new number.
    then: This is fine, because it adds at most 6 more real changes.
  - change: A step can add a number to a whole stretch.
    then: Now cards can grow again and again. Store the largest and the smallest card of a block. If both change by the same amount, note it for the whole block.
practice:
  name: Can you answer these queries IV
  url: https://www.spoj.com/problems/GSS4/
bug:
  hints:
    - In the samples, there is never a card larger than 1 next to many cards with 1.
    - The cards are 3, 1, 1 and 1. What is their average? And can the machine still change something?
  broken: 'if (from > high || to < low || sums[block] < 2 * (high - low + 1)) return'
  fixed: 'if (from > high || to < low || sums[block] === high - low + 1) return'
  why: The broken line skips a block if the average is below 2. But one larger card can hide among many ones. Only when the sum is exactly the number of cards, all of them are 1.
---
A row of `n` cards lies on a table. Each card shows a number.

There is a funny machine with wheels. When it rolls over a card, it replaces the number by its square root and drops everything after the point. So 30 becomes 5, because 5 × 5 is 25 and 6 × 6 is 36, which is too much. A 1 stays a 1.

There are `q` steps, one after another. In each step, the machine rolls over all cards from place `a` to place `b`, or someone asks for the sum of all cards from place `a` to place `b`.

## Input

The first line has `n` and `q`. The second line has the `n` numbers on the cards. Each of the next `q` lines has three numbers `t`, `a` and `b`. If `t` is `1`, the machine rolls. If `t` is `2`, it is a question.

## Output

For each question, print the sum at this moment on its own line. There is at least one question.

## Limits

- `1 ≤ n, q ≤ 100,000`
- each card shows a number from `1` to `10,000,000,000`
- `1 ≤ a ≤ b ≤ n`
