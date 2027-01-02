---
title: Short labels for the jam jars
level: hard
topic: tries
added: 2027-01-02T19:18:00+06:00
summary: Write only the beginning of each name on its jar. All labels must be different. What is the fewest letters?
time: 1
memory: 256
samples: 2
notes:
  - For example, the labels "p", "pl" and "a" have 4 letters together. Two of the names begin with "pl", so "p" and "pl" are the shortest labels for them.
  - Each jar gets its first letter.
hints:
  - Put all names into a tree of letters. A label is a place in this tree. Which places can a name choose?
  - Look at one place of the tree and at all names below it. At most how many of them can use this place? Is it good to leave it empty?
  - Go from the deepest places up to the top. If a place is free, one of the labels below should move up to it. Which one saves the most letters?
quiz:
  options: [heaps, strings, greedy]
  tell: >-
    Names may be cut to beginnings, and equal beginnings get in each other's way. All beginnings of many words form one tree.
thinking:
  limits: >-
    All names together have up to 200,000 letters. So there are at most 200,000 places in the tree, but one name can be very long, so the tree can be very deep.
  slow: >-
    Try each length for each name, and keep the best choice in which all labels are different.
  pattern: >-
    Each free place in the tree can save letters for one label below it. And the longest label below gains the most.
  build: >-
    Build the tree of all names, and mark the places where a name ends. Each place keeps a heap with the lengths of the labels below it, the longest one on top. Go through the places from the last one to the first one, so that all places below come first. If a name ends here, its label stays here for now, so add this depth to the heap. If no name ends here, the place is free, so take out the longest label and put in this depth. Then pour the heap into the heap of the place above, always the smaller one into the larger one. At the top, add up all lengths.
  corners: >-
    A label must have at least one letter, so the top of the tree cannot be used. One name can be the beginning of another one. The tree can be 200,000 letters deep, so do not use calls inside of calls.
complexity:
  time: O(s × log²(s))
  space: O(s)
  why: Here s is the number of all letters. Each length is moved into another heap at most log(s) times, because the heap at least doubles each time.
method:
  name: From the bottom up, longest one moves up
  spot:
    - Words are replaced by their beginnings
    - All results must be different
    - The total length should be small
  steps:
    - Build a tree of all words.
    - Handle deep places first.
    - Fill each free place with the longest label below.
    - Join small heaps into large ones.
  why: >-
    A label is a place above or at the end of its name, and no two labels use the same place. Suppose the best answer for everything below a place is known, and now the place itself can be used. If a name ends here, we give the place to this name for now, because it has no other place at or below this one. Otherwise, one label from below can move up. All labels below may move here, because this place is on the way to the top for each of them. Moving one with length d saves d minus the depth of this place. So the longest one is the best choice, and it always saves something. Is it bad for later? No, because what is left is a list of lengths, and after this choice, this list is the best possible one, place by place, if you sort it. A later place above again takes away only the longest one. So a better list now is never worse later.
ways:
  - name: All choices of lengths
    time: O(product of all lengths)
    note: Good for testing with few short names.
  - name: Heaps that join
    time: O(s × log²(s))
    note: Short and fast enough.
  - name: Names in the order of their length
    time: O(s × log(s))
    note: Walk through the tree in depth-first order and use one segment tree for all lengths, so that no heaps have to be joined.
tips:
  - Nodes of a tree that were made later are never above earlier ones. So going backwards through the list replaces recursion.
  - Join the smaller heap into the larger one. Then each item moves only a few times.
  - If one item may take a free place, ask which one gains the most.
twists:
  - change: Each label must be longer than one letter.
    then: Do not fill the free places at depth 1.
  - change: Each label must be a beginning that no other name has.
    then: Then there is no choice at all. Walk down the tree until only one name is below.
  - change: A few labels may be equal.
    then: Let each place hold several labels. Move up as many of the longest ones as there is room.
practice:
  name: Short Code
  url: https://codeforces.com/problemset/problem/965/E
bug:
  hints:
    - In the samples, no name is the beginning of another name.
    - Take the names a and ab. Who can use the label a, and is the label ab still needed?
  broken: 'pop(heap)'
  fixed: 'if (!isName[node]) pop(heap)'
  why: If a name ends at a place, this name needs the place itself. The broken line also throws away a label from below, and its letters are missing in the sum.
---
In a cellar, there are `n` jars of jam. Each one has a name, and all names are different. You want to put a label on each jar. A label is a beginning of the name, with at least one letter, and it can also be the whole name.

All labels must be different. A label may be the same as the full name of another jar.

You do not like to write. What is the smallest number of letters that all labels have together?

## Input

The first line has `n`. Then `n` lines follow with one name each, in small letters from `a` to `z`.

## Output

Print the smallest number of letters.

## Limits

- `1 ≤ n ≤ 100,000`
- all names together have at most `200,000` letters
