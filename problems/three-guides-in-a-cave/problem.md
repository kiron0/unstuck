---
title: Three guides in a cave
level: medium
topic: trees
added: 2026-12-29T23:17:00+06:00
summary: Two guides wrote down the halls of a cave in different orders. What did the third guide write?
time: 2
memory: 256
samples: 2
notes:
  - Hall 1 has only a left tunnel, to hall 2. Hall 2 has only a right tunnel, to hall 3. The third guide leaves hall 3 first, then hall 2, and hall 1 at last.
  - Each hall has only a right tunnel to the next one.
hints:
  - Look at the list of the first guide. Which hall is directly behind the entrance? Now find this hall in the second list. What is on its left side there?
  - In the second list, everything before this hall belongs to its left tunnel, and everything after it to its right tunnel. So you know how many halls each side has. Where are these halls in the first list?
  - Directly after the first hall, the first list has all halls of the left tunnel, and then all of the right one. So both sides are smaller problems of the same kind. Use a map from each hall to its place in the second list.
quiz:
  options: [heaps, two-pointers, network-flow]
  tell: >-
    Each hall has at most two tunnels that never meet again. The two lists are two orders of the same walk.
thinking:
  limits: >-
    There are up to 100,000 halls. The cave can be one long line, so each step must not depend on the size of the rest.
  slow: >-
    Search for the first hall in the second list, cut both lists into pieces, and go on with the copies. For a long line, this takes n × n steps.
  pattern: >-
    One list shows the root of each part, and the other one shows what is left and right of it. Together, they fix the whole tree. This is a classical task about the three orders of a walk.
  build: >-
    Describe a part of the cave by three numbers. These are its beginning in the first list, its beginning in the second list and its size. Its first hall is at its beginning in the first list. Look up the place of this hall in the second list, and compute the size of the left side. Then you have the three numbers for both sides. For the third list, write down the first hall of each part, then handle the right side, and then the left side. At the end, turn the whole list around.
  corners: >-
    A side can be empty, so skip parts of size 0. A cave that is one long line is too deep for recursion in many languages, so keep the open parts on a stack. Do not search for a hall in the second list each time, but save all places once.
complexity:
  time: O(n)
  space: O(n)
  why: Each hall is the first one of exactly one part, and each part takes a constant number of steps.
method:
  name: Split two orders of a tree
  spot:
    - Two orders of the same walk through a tree are given
    - The tree itself or another order is wanted
    - All names are different
  steps:
    - The first item of the first order is the root.
    - Its place in the second order splits the rest into left and right.
    - Compute where both sides are in the two lists.
    - Repeat this for both sides, without copying anything.
  why: >-
    The first guide writes a hall before everything behind it, so the first hall of a part is its root. The second guide writes the whole left side, then the root, and then the whole right side. So the place of the root fixes the size of the left side. The first guide also finishes the left side before the right one, so both sides are connected stretches in both lists. For the third list, the order is left, right, root. Read backwards, this is root, right, left, and this order is easy to write from the top.
ways:
  - name: Copy the pieces
    time: O(n²)
    note: Very short, and fine for a few thousand halls.
  - name: Places in a map, parts as numbers
    time: O(n)
    note: By recursion, or with a stack of open parts.
  - name: One pass with a stack
    time: O(n)
    note: Go through the first list, and leave halls whenever the second list says so. Even shorter, but harder to explain.
tips:
  - Draw the two lists, and mark root, left and right in both. The formulas for the borders follow from this picture.
  - Check your borders with sizes. Left, right and one root must add up to the size of the part.
  - If you only had the lists of the first and the third guide, a hall with one tunnel could not be decided. The list of the second guide is really needed.
twists:
  - change: You have the lists of the second and the third guide.
    then: The root is at the end of the third list. All other steps are the same.
  - change: How deep is the cave?
    then: Save the depth with each open part, and take the largest one.
  - change: The halls are numbered so that left is always smaller and right always larger.
    then: Then the second list is simply sorted, and the first list alone is enough.
practice:
  name: Tree Traversals
  url: https://cses.fi/problemset/task/1702
bug:
  hints:
    - In the samples, no hall has two tunnels.
    - A hall has a left side with two halls and a right side with one. Where does the right side begin in the first list?
  broken: 'open.push([start + 1, place[root] + 1, size - left - 1])'
  fixed: 'open.push([start + left + 1, place[root] + 1, size - left - 1])'
  why: In the first list, the whole left side comes directly after the root. The broken line lets the right side begin there as well, so it reads the wrong halls.
---
A cave has `n` halls. From each hall, there can be a tunnel to the left and a tunnel to the right. Tunnels only lead deeper into the cave, and no two of them end in the same hall.

Three guides walk through the whole cave in the same way. From each hall, they first explore everything behind the left tunnel, and then everything behind the right tunnel. But they write down the halls at different moments.

- The first guide writes a hall when entering it for the first time.
- The second guide writes a hall after the left side is done, and before going to the right.
- The third guide writes a hall when leaving it for the last time.

The notes of the third guide are lost. What was in them?

## Input

The first line has `n`. The second line has the list of the first guide, and the third line has the list of the second guide.

## Output

Print the list of the third guide.

## Limits

- `1 ≤ n ≤ 100,000`
- the halls have the numbers from `1` to `n`
- the two lists belong to a real cave
