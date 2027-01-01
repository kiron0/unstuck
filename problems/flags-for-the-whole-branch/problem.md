---
title: Flags for the whole branch
level: hard
topic: segment-trees
added: 2027-01-02T04:10:00+06:00
summary: A group and all groups under it change to one flag colour. How many colours does a branch have now?
time: 3
memory: 256
samples: 2
notes:
  - At first, the branch of group 2 has the colours 3, 1 and 3, so two different ones. Then group 2 and both groups under it change to colour 2. Now the whole tree has the colours 1, 2, 2, 2 and 1.
  - Nobody changes a flag. The branch of group 3 is only group 3.
hints:
  - A branch is spread over the tree. Is there an order of the groups in which each branch stands next to each other?
  - After that, each change paints a stretch of a row, and each question is about a stretch. What would you store for a block of the row, so that two blocks can be joined quickly? There are only 30 colours.
  - Store a set of colours as the bits of one number. And when a whole block gets one colour, leave a note at the block instead of going down. What does such a note tell you when a question comes?
quiz:
  options: [trees, union-find, fenwick-trees]
  tell: >-
    Stretches are changed as a whole, and questions are about stretches too. Two halves of a stretch can be joined with one step.
thinking:
  limits: >-
    There are up to 100,000 groups and 100,000 messages. One branch can be the whole tree, so walking through a branch for each message takes too long.
  slow: >-
    For each message, walk through all groups in the branch, and paint them or collect their colours.
  pattern: >-
    Number the groups so that each branch becomes a stretch. Then it is a row with painted stretches, and a tree of blocks does the rest.
  build: >-
    Count the groups in each branch. Give each group a place so that its branch fills the places directly after it. Build a tree of blocks over the row. Each block has the set of its colours, with one bit for each colour. To paint a whole block, set its bits to this one colour and leave a note. Before you go below a block with a note, pass the note on to both halves. For a question, join the bits of the blocks in the stretch, and count the bits that are 1.
  corners: >-
    A block with a note has just one colour, so a question can stop there, even if it only needs a part of the block. A new paint replaces all old colours in the stretch. The tree can be a long chain, so avoid functions that call themselves for each level of it.
complexity:
  time: O((n + q) × log(n))
  space: O(n)
  why: Each message touches a few blocks on each level of the tree of blocks.
method:
  name: Branch as a stretch, with notes on blocks
  spot:
    - Changes and questions for whole branches
    - The kinds fit into the bits of one number
    - The order inside a branch does not matter
  steps:
    - Number the tree so that branches are stretches.
    - Build blocks that join with OR.
    - Leave a note when a whole block changes.
    - Pass the note on before you go deeper.
  why: >-
    In the new order, a group comes first, and then all groups under it follow before anything else. So a branch is exactly the stretch that begins at its group and is as long as the number of groups in it. The colours in a block are the colours in its left half together with those in its right half, and OR joins two sets. A note says that all places in the block have this colour since the last change there. It is passed on before a smaller part changes, so it is never older than what is written below it. So each question sees the last colour of every place.
ways:
  - name: Walk through the branch
    time: O(n × q)
    note: Very simple. Good for testing.
  - name: Blocks with a fixed size
    time: O(q × √n)
    note: Each block keeps its bits and maybe one common colour. Easier to write, but slower.
  - name: Tree of blocks with notes
    time: O((n + q) × log(n))
    note: Works for every kind of stretch change that can be written as a note.
tips:
  - A branch of a tree becomes a stretch of a row if you number the tree from top to bottom, one branch after another.
  - Up to about 60 kinds fit into one number. Then OR joins two sets, and counting the bits gives the size.
  - If a whole block has one value, a question does not have to go deeper.
twists:
  - change: There are up to 100,000 colours, but no changes.
    then: The bits do not fit any more. Pour the smaller set into the larger one from below.
  - change: The question asks how often one colour comes up in a branch.
    then: Keep a count for each colour in each block. With 30 colours, this is 30 times as much memory.
  - change: A group changes its flag alone.
    then: Then no notes are needed. Change one place, and join the blocks above it again.
practice:
  name: New Year Tree
  url: https://codeforces.com/problemset/problem/620/E
bug:
  hints:
    - In the samples, nobody asks about a part of a branch that was painted before.
    - Take three groups in a chain with the colours 1, 2 and 3. Paint the branch of group 1 with colour 5, and then ask about group 2.
  broken: 'if (note[node] && from <= low && high <= to) return note[node]'
  fixed: 'if (note[node]) return note[node]'
  why: A note is true for every part of its block. The broken line goes past it and finds old colours below.
---
A scout club has `n` groups. Group `1` is at the top, and each other group belongs to one group above it. Each group has a flag in one of 30 colours.

The branch of a group is the group itself, all groups that belong to it, all groups that belong to those, and so on.

There are `q` messages, one after the other. Each message is one of these two:

- `1 v c`: All groups in the branch of group `v` change to colour `c`.
- `2 v`: How many different colours are there in the branch of group `v` right now?

## Input

The first line has `n` and `q`. The second line has the `n` colours at the start. The third line has `n - 1` numbers, and they tell for the groups `2` to `n` which group is directly above. Then `q` lines follow with one message each.

## Output

Print the answer for each message of the second kind on its own line.

## Limits

- `2 ≤ n ≤ 100,000` and `1 ≤ q ≤ 100,000`
- each colour is from `1` to `30`
- the group above group `i` has a number smaller than `i`
- there is at least one message of the second kind
