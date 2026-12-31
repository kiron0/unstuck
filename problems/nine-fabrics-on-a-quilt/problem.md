---
title: Nine fabrics on a quilt
level: easy
topic: hashing
added: 2026-12-31T15:20:00+06:00
summary: No fabric may be twice in a row, in a column or in a block of the quilt. Check many unfinished quilts.
time: 2
memory: 256
samples: 2
notes:
  - On the first quilt, no fabric is used twice at all. On the second one, fabric 5 is twice in the first row.
  - The two patches with fabric 1 are in different rows and in different columns, but in the same block.
hints:
  - Take a single patch. With how many other patches do you have to compare it, and what do you want to know about them?
  - You only want to know if the same fabric was already seen in this row, in this column or in this block. So you can take notes and look at each patch once. What must be on a note?
  - The kind of the group, its number and the fabric. The blocks need numbers too. The row divided by 3 tells you one of three stripes, and so does the column.
quiz:
  options: [backtracking, bits, two-pointers]
  tell: >-
    You only ask if something was seen before in the same group. Notes in a set answer this at once, and nothing has to be tried or filled in.
thinking:
  limits: >-
    There are up to 2,000 quilts with 81 patches each, so there are 162,000 patches. If you compare each patch with all others of its quilt, this takes about 13,000,000 steps. That would work too, but notes need only three steps for each patch.
  slow: >-
    Go through all pairs of patches on a quilt. If both have the same fabric, check if they share a row, a column or a block. This is right, but easy to get wrong in the details.
  pattern: >-
    The three rules are the same rule for three kinds of groups. Each patch belongs to one row, one column and one block. So the check is always the same, and only the name of the group changes.
  build: >-
    Start each quilt with an empty set. For each patch with a fabric, make three notes, for the row, the column and the block, each with the fabric. If a note is already in the set, the quilt is wrong. Otherwise put it in. The number of the block is three times the stripe of the row plus the stripe of the column.
  corners: >-
    Free places have no fabric, so skip them. A quilt can follow all rules even if it can never be finished, and this does not matter here. Two blocks must never get the same number, so do not simply add the two stripes. Empty the set for each new quilt.
complexity:
  time: O(t × 81)
  space: O(1)
  why: Here t is the number of quilts. Each patch makes three notes, and one quilt never has more than 243 of them.
method:
  name: Notes with the group and the value
  spot:
    - Something may be only once in each group
    - Each item belongs to several groups
    - The groups can be numbered
  steps:
    - Give each group a clear name.
    - Make a note with the group and the value.
    - Stop if the note exists already.
    - Otherwise keep the note.
  why: >-
    A rule is broken exactly if two patches share a group and a fabric. Take such a pair. When the later one of the two is read, the note of the earlier one is already in the set, because both make the same note for this group. So the check finds it. The other way round, a note is in the set only if an earlier patch made it, and then this patch has the same group and the same fabric. This needs different names for different groups, and that is why the number of the block has to be right.
ways:
  - name: Compare all pairs
    time: O(t × 81²)
    note: No clever numbers needed. Good for testing.
  - name: One pass for each kind of group
    time: O(t × 81)
    note: Go over the rows, then over the columns, then over the blocks. It is fast, but you write nearly the same code three times.
  - name: Notes in one set
    time: O(t × 81)
    note: One pass and one check for all three rules.
  - name: Bits
    time: O(t × 81)
    note: Keep 27 small numbers, one for each group, with one bit for each fabric. This is the fastest way.
tips:
  - If several rules look alike, find one rule with a different name each time. Then there is only one place for mistakes.
  - Row and column to one number works as row × width + column. Here it is used for the 3 × 3 blocks, so the width is 3.
  - Test the number of the block for a full quilt. A wrong formula often looks fine on quilts with only a few patches.
twists:
  - change: The quilt has 16 × 16 patches and blocks of 4 × 4.
    then: Replace 3 by 4 and 9 by 16, and read each fabric as a number or a letter. The rest stays.
  - change: Both long diagonals must follow the rule too.
    then: These are just two more groups. Make a note for them if the row is equal to the column, or if both together make 8.
  - change: You have to finish the quilt.
    then: Now you must try fabrics and take them back. The same notes tell you quickly which ones are allowed.
practice:
  name: Valid Sudoku
  url: https://leetcode.com/problems/valid-sudoku/
bug:
  hints:
    - In the samples, the quilts that follow the rules have only a few patches.
    - Which number does the program give to the block at the top right, and which one to the block at the bottom left?
  broken: 'const block = Math.floor(row / 3) + Math.floor(column / 3)'
  fixed: 'const block = Math.floor(row / 3) * 3 + Math.floor(column / 3)'
  why: The broken line gives the same number to different blocks, for example to the top right one and the bottom left one. Then a fabric that is in both of them looks like a mistake.
---
A club sews quilts. Each quilt is a square with 9 rows and 9 columns of patches, and there are nine fabrics with the numbers from `1` to `9`.

Thick lines divide the quilt into 9 blocks with 3 rows and 3 columns each. The club has one rule. In each row, in each column and in each block, no fabric may be used twice.

Many quilts are not finished yet, so some places are still free. Check if the patches that are already there follow the rule. It does not matter if the quilt can really be finished.

## Input

The first line has `t`, the number of quilts. Then the quilts follow, each with 9 lines. Each line has 9 characters for the places of one row. A digit from `1` to `9` is a fabric, and a dot is a free place.

## Output

For each quilt, print `fine` if all patches follow the rule, and `clash` if not, on its own line.

## Limits

- `1 ≤ t ≤ 2,000`
