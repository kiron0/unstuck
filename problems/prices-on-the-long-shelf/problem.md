---
title: Prices on the long shelf
level: hard
topic: segment-trees
added: 2026-12-31T06:20:00+06:00
summary: Prices on a stretch of a shelf are multiplied and raised, again and again. In between, someone asks for a total.
time: 4
memory: 512
samples: 2
notes:
  - After the change, the prices are 1, 7, 9 and 4. The first two cost 8, and all of them cost 21.
  - The total is 1,500,000, and its last six digits are 500000. The second total is 7, and it is printed without zeros in front.
hints:
  - If every item of a stretch is multiplied by f and raised by p, what happens to the total of this stretch? Do you have to know the single prices?
  - The new total is f times the old one, plus p for each item. So a whole block can be changed at once. Leave a note at the block for later. What do you do if there is already a note?
  - Join both notes into one. First multiply by f1 and add p1, then multiply by f2 and add p2. This is the same as multiplying by f1 × f2 and adding p1 × f2 + p2. The order matters.
quiz:
  options: [fenwick-trees, prefix-sums, fast-powers]
  tell: >-
    Whole stretches change and are asked about, in any order. Two changes in a row can be written as one change of the same kind, so notes on blocks work.
thinking:
  limits: >-
    There can be 50,000 items and 50,000 lines. If each line touches all items, this takes 2,500,000,000 steps. With blocks in a tree, each line touches about 60 blocks.
  slow: >-
    Keep the prices in a list, and change or add up each item of the stretch. This works for a few thousand items and lines.
  pattern: >-
    A change has two numbers, a factor and an extra amount. If you do two changes after each other, the result has the same form again. So any number of waiting changes fits into two numbers.
  build: >-
    Build a tree of blocks. Each block stores its total, and a note with a factor and an extra amount for the blocks below. A fresh note is 1 and 0. To change a stretch, go down from the top. If a block lies completely inside, change its total and join the change with its note. Otherwise, first pass the note on to both halves, go into them, and then add up their totals. For a question, go down in the same way and pass notes on too.
  corners: >-
    Join notes in the right order. The new factor also applies to the old extra amount. Only the last six digits are wanted, so take the remainder after dividing by 1,000,000 after each step. A factor of 0 is allowed and clears a stretch. Print the remainder as a plain number.
complexity:
  time: O((n + q) log n)
  space: O(n)
  why: Each line visits at most about four blocks on each level of the tree.
method:
  name: Notes that can be joined (lazy marks)
  spot:
    - Changes and questions for whole stretches
    - A change can be applied to a total at once
    - Two changes in a row make one change
  steps:
    - Write down how a change acts on a total.
    - Write down how two changes are joined.
    - Stop at blocks that are completely inside.
    - Pass notes on before you go deeper.
  why: >-
    A total is always right for its block, except for notes that wait in larger blocks above. When you go down, you pass on every note on the way, so at the blocks you reach, nothing is waiting above. Changing the total of a full block is right, because multiplying and adding can be done for the sum. The note promises the same change for all parts below. If it is passed on later, the parts get exactly what they would have got at once, because the notes are joined in the order in which the changes came. After the halves are right, their sum is right for the block above.
ways:
  - name: Change each item
    time: O(n × q)
    note: A simple list. Good for testing.
  - name: Blocks of about √n items
    time: O(q × √n)
    note: One note for each block, and single items are changed only at the two ends. Less code, and often fast enough.
  - name: Tree with notes
    time: O((n + q) log n)
    note: The same idea on all levels.
tips:
  - Before you write a tree with notes, answer two questions on paper. How does a note change a total? How are two notes joined?
  - Setting all values to p is the factor 0 and the amount p. Adding p is the factor 1. So this one tree can do three kinds of changes.
  - If results are strange, test with two changes on the whole shelf and one question. Then only the joining can be wrong.
twists:
  - change: Someone asks for the largest price in a stretch, without remainders.
    then: Store the largest value. With factors that are not negative, it is changed in the same way.
  - change: Only single prices are asked.
    then: You need no totals. Collect the notes on the way from the top to the item.
  - change: A change can be undone later.
    then: With remainders, undoing needs an inverse factor. It is easier to store old versions of the tree.
practice:
  name: Range Affine Range Sum
  url: https://atcoder.jp/contests/practice2/tasks/practice2_k
bug:
  hints:
    - The samples have at most one change that touches a price more than once.
    - All prices are first raised by 1 and then doubled. What should happen to the 1?
  broken: 'extras[block] = (extras[block] + extra) % MOD'
  fixed: 'extras[block] = (extras[block] * factor + extra) % MOD'
  why: The waiting amount was added before the new change. So the new factor must multiply it as well. The broken line adds the two amounts without this, and smaller blocks get the wrong prices later.
---
A shop has a very long shelf with `n` items in a row. Each item has a price.

The owner changes prices often, and always for a whole stretch of the shelf. In such a change, each price in the stretch is first multiplied by `f`, and then `p` is added.

In between, the owner asks what all items in a stretch cost together. The totals get huge, so only the last six digits are wanted.

## Input

The first line has `n` and `q`. The second line has the `n` prices. Each of the next `q` lines is one of these:

- `1 a b f p` changes the prices of the items from place `a` to place `b`
- `2 a b` asks for the total price of the items from place `a` to place `b`

There is at least one question.

## Output

For each question, print the remainder of the total after dividing by `1,000,000`, each on its own line.

## Limits

- `1 ≤ n, q ≤ 50,000`
- `1 ≤ a ≤ b ≤ n`
- each price, `f` and `p` are from `0` to `999,999`
