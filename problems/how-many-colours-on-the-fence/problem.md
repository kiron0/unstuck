---
title: How many colours on the fence
level: medium
topic: segment-trees
added: 2027-01-01T14:24:00+06:00
summary: Single boards of a fence are painted again and again. Count the different colours in many stretches.
time: 3
memory: 256
samples: 2
notes:
  - At first, the boards 2 to 4 have the colours 2, 1 and 3. Then board 1 gets colour 2, so the whole fence has the colours 2, 2, 1, 3, which are 3 different ones.
  - There is a single board, and it always has one colour.
hints:
  - Without any painting, prepared results for blocks of boards would help. What should a block store so that two blocks can be joined?
  - The number of colours is not enough, because both blocks can have the same colour. Store the set of colours. How can you store a set of 30 colours in a single number?
  - Use one bit for each colour. Joining two blocks is then OR. Build a tree of blocks. Painting a board changes only the blocks above it.
quiz:
  options: [fenwick-trees, prefix-sums, hashing]
  tell: >-
    Single values change, and questions about stretches come in between. The results of two parts can be joined, but not taken apart again.
thinking:
  limits: >-
    There are up to 200,000 boards and 200,000 events. Reading each stretch board by board can take 40,000,000,000 steps. In a tree of blocks, each event needs about 36 blocks.
  slow: >-
    For each question, go through the stretch and put the colours into a set.
  pattern: >-
    There are only 30 colours, so a set of colours fits into one number. Two neighbouring sets are joined with one operation. And a stretch can always be put together from a few prepared blocks.
  build: >-
    Put the bit of each board into the lower half of a list. Each entry above is the OR of its two entries below. To paint a board, replace its bit, and then work out all entries above it again from both parts. For a question, walk up from both ends of the stretch, and join the blocks that lie inside. At the end, count the bits.
  corners: >-
    When a board gets a new colour, the old colour may disappear from a block. So the entry must be computed from both parts again. Just adding the new bit is not enough. A board can also be painted in the colour that it already has.
complexity:
  time: O(n + q × log n)
  space: O(n)
  why: The tree is built once. Each event goes from the boards up to the top, and this takes about 18 steps.
method:
  name: Tree of blocks with sets as bits
  spot:
    - Single values change between questions
    - The result of a stretch can be joined from parts
    - There are only a few different kinds
  steps:
    - Write each value as one bit.
    - Join two blocks with OR.
    - After a change, compute all blocks above again.
    - For a question, join the blocks inside the stretch.
  why: >-
    Every entry of the tree is the set of colours in its block. This is true for single boards, and if it is true for two halves, OR makes it true for both together. When a board is painted, only blocks that hold this board can change. These are exactly the entries on the way to the top. Each of them is computed again from its two parts, so old colours that are gone disappear. For a question, the walk from both ends takes blocks that lie completely inside the stretch and together cover it. So their OR has a bit for each colour in the stretch, and the number of bits is the answer. If blocks share a colour, its bit is still there only once.
ways:
  - name: Read each stretch
    time: O(n × q)
    note: Good for testing.
  - name: One Fenwick tree for each colour
    time: O(30 × q × log n)
    note: Count each colour alone, and look for counts above 0. It works, but it is about 30 times as much work.
  - name: Blocks of equal size
    time: O(q × √n)
    note: Cut the fence into about 450 blocks, and keep a count of each colour for each block.
  - name: Tree of blocks
    time: O(n + q × log n)
    note: One number for each block, and short code.
tips:
  - Ask what two blocks need to know about each other. Here it is the set, not its size.
  - OR cannot be undone. So never try to remove something from an entry, but compute it again from below.
  - Small sets fit into one number. In TypeScript, this works for up to 32 kinds with the usual operations.
twists:
  - change: A whole stretch of boards is painted at once.
    then: Keep a note at a block that says "all in this colour", and pass it down only when you need the parts.
  - change: There are 1,000,000,000 different colours.
    then: Bits do not help any more. Without painting, sort the questions by their right end, and count only the last board of each colour.
  - change: The most common colour in a stretch is asked.
    then: A set is not enough, and neither is the best of both parts. Counting in blocks is a good way to start.
practice:
  name: Distinct Characters Queries
  url: https://codeforces.com/problemset/problem/1234/D
bug:
  hints:
    - In the samples, a colour that is painted over is still somewhere else in the stretch.
    - Two boards have the colours 1 and 2. Now the second one is painted with 1. Which colours are on the fence, and which ones does the top entry hold?
  broken: 'for (at >>= 1; at > 0; at >>= 1) tree[at] |= 1 << colour'
  fixed: 'for (at >>= 1; at > 0; at >>= 1) tree[at] = tree[2 * at] | tree[2 * at + 1]'
  why: The broken line adds the new colour, but the old one stays in the entry, even if no board has it any more.
---
A long fence has `n` boards in a row. Each board has one of 30 colours, and the colours have the numbers `1` to `30`.

Children paint the fence all summer. There are `q` events, and each one is of one of two kinds:

- `1 i c`: board `i` is painted with colour `c`. The old colour is gone.
- `2 a b`: somebody walks along the fence from board `a` to board `b` and counts the different colours on these boards.

Find the result of each walk.

## Input

The first line has `n` and `q`. The second line has `n` numbers, the colours at the beginning. Each of the next `q` lines has one event.

## Output

Print the result for each event of the second kind on a line of its own.

## Limits

- `1 ≤ n, q ≤ 200,000`
- all colours are from `1` to `30`
- `1 ≤ i ≤ n` and `1 ≤ a ≤ b ≤ n`
- there is at least one event of the second kind
