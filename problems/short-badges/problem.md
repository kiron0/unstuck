---
title: Short badges
level: medium
topic: tries
added: 2026-12-28T23:14:00+06:00
summary: Print as few letters of each name as possible, so that no two guests can be mixed up.
time: 2
memory: 256
samples: 2
notes:
  - Three names start with an m. The letters mar are shared by mara and marco, so both need a fourth letter.
  - All three names have different first letters.
hints:
  - For one name, try the beginnings with one letter, two letters and so on. What makes a beginning good enough?
  - A beginning is good when no other name starts with it. So you need to know how many names share it. Names with the same beginning can share the work of counting.
  - Put all names into a tree with one step for each letter, and count at each step how many names pass. Then walk down again with each name, and stop at the first step that only this name has used.
quiz:
  options: [hashing, strings, binary-search]
  tell: >-
    Many words, and the question is about their beginnings. A tree in which equal beginnings share the same path answers it while you read the word. This is called a trie.
thinking:
  limits: >-
    Up to 300,000 letters in all names together. You can look at each letter a few times. Comparing every pair of 100,000 names gives 5 billion pairs.
  slow: >-
    For each name, compare it with every other name and note the longest common beginning. A hundred names that start with `mar` are all compared letter by letter, and `m`, `a`, `r` are read again each time.
  pattern: >-
    Equal beginnings should be stored once. If names are paths in a tree, all names with the same beginning walk along the same edges and split where they differ. A counter at each point then says how many names share this beginning.
  build: >-
    Go through the letters of a name. At each letter, step to the next point, make it if it is new, and count the visit. After all names are in, walk through each name once more. The first point with the count `1` belongs to this name alone, so the badge ends there.
  corners: >-
    A name can be the beginning of a longer one, like `ann` and `anna`. Then every point on its way is shared, and the badge needs the whole name. The longer name goes on until it is alone. All names are different, so no two badges are equal.
complexity:
  time: O(L)
  space: O(26 × L)
  why: L is the number of letters in all names. Each letter takes one step in each of the two walks.
method:
  name: A tree of beginnings
  spot:
    - Many words, and the question is about how they start
    - You look up words letter by letter
    - Many words share their first letters
  steps:
    - Begin with a tree that has only a root.
    - For each word, walk from the root and add a new point for each step that is missing.
    - Keep at each point what you need to know, such as the number of words that pass.
    - Answer a question by walking along the letters.
  why: >-
    Two words use the same point exactly when all their letters up to there are equal. So the counter at a point is the number of words with this beginning. On the way down, this number never rises. So the first point with the count `1` is the shortest beginning that belongs to one word only.
ways:
  - name: Compare every pair
    time: O(n × L)
    note: Up to a few thousand names.
  - name: Count all beginnings in a map
    time: O(sum of squares of the lengths)
    note: Short code, and fine for short names. One very long name breaks it.
  - name: Sort the names
    time: O(L log n)
    note: Only the two neighbours in the sorted list matter. Needs little memory.
  - name: A tree
    time: O(L)
    note: Best when more questions about beginnings follow.
tips:
  - Store the tree in one long list with 26 places for each point. It is faster than objects.
  - The number of points is at most the number of letters plus one. Use that for the size of the list.
  - Test a name that is the beginning of another one, and a name with a single letter.
twists:
  - change: Suggest the three best words while someone types
    then: Store the best three at each point when you add the words.
  - change: Names can be removed again
    then: Walk along the name and lower the counters. A point with the count `0` counts as missing.
  - change: The shortest part from anywhere in the name, not only from its start
    then: Put every ending of each name into the tree, and remember which name has passed.
practice:
  name: Implement Trie (Prefix Tree)
  url: https://leetcode.com/problems/implement-trie-prefix-tree/
bug:
  hints:
    - In the samples, no name is the beginning of another one. Try `ann` and `anna`.
    - What happens when the walk never finds a point with the count `1`?
  broken: let length = 0
  fixed: let length = name.length
  why: If every beginning of a name is shared, the loop ends without a hit. The broken line then prints an empty badge, but the whole name is needed.
---
`n` guests come to a party, and each one gets a badge. To save ink, the host prints only the first letters of each name.

A badge is clear if no other guest has a name that starts with the letters on it. For each guest, find the shortest clear badge. If even the full name is the beginning of another name, print the full name.

## Input

The first line has `n`. Each of the next `n` lines has one name.

## Output

Print one line for each guest, the letters on the badge, in the order of the input.

## Limits

- `1 ≤ n ≤ 100,000`
- All names are different and have only lowercase letters
- All names together have at most `300,000` letters
