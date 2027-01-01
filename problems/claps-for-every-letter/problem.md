---
title: Claps for every letter
level: medium
topic: tries
added: 2027-01-01T09:20:00+06:00
summary: Names are read letter by letter, and everyone whose name still fits claps. How many claps does each name get?
time: 3
memory: 256
samples: 2
notes:
  - For "lena", Lena and Lisa clap after l, and then only Lena claps after e, n and a. This is 2 + 1 + 1 + 1 = 5. For "lisa" it is the same. For "omar", only Omar claps.
  - There is one child, so each of the three letters gets one clap.
hints:
  - After some letters, who claps? It is everybody whose name starts with these letters. How often is the same beginning counted again and again?
  - Put all names into a tree of letters. Each place in the tree is one beginning. What should you store there?
  - Store how many names pass each place. Then walk through the tree once more for each name, and add up these numbers.
quiz:
  options: [hashing, strings, heaps]
  tell: >-
    Many words are compared by their beginnings. In a tree of letters, words with the same beginning share the same way.
thinking:
  limits: >-
    There are up to 100,000 names with at most 500,000 letters in total. Comparing each name with each other one can take 10,000,000,000 comparisons. But walking along all letters a few times is easy.
  slow: >-
    For each name and each of its beginnings, go through all names, and count those that start in the same way.
  pattern: >-
    The same beginnings appear in many names. In a tree of letters, each beginning is exactly one place. So its number of names has to be counted only once, and everyone can read it.
  build: >-
    Insert all names. For each letter, go to the next place, create it if it does not exist, and raise its number by 1. Then walk along each name again and add up the numbers of the places that you visit. The root is not counted, because it belongs to no letter.
  corners: >-
    Two children can have the same name, and both clap. One name can be the beginning of another one. Then the child with the short name stops clapping after the last letter of their name. The sum can be larger than the number of children.
complexity:
  time: O(s)
  space: O(s × 26)
  why: Here, s is the number of all letters. Each letter is one step when the names are inserted, and one step when they are read.
method:
  name: Count the words that pass each place
  spot:
    - Words with the same beginning
    - A number is needed for each beginning
    - The total length of all words is limited
  steps:
    - Put all words into a tree of letters.
    - Count at each place how many words pass it.
    - Walk along a word to read its numbers.
    - Combine them for the answer.
  why: >-
    A place in the tree belongs to one row of letters, the letters on the way from the root. A name passes this place exactly if it starts with this row. So the number at the place is the number of children who clap after these letters. While a name is read, the beginnings are exactly the places on its way. The sum of their numbers is then the sum of all claps. Nothing is counted twice, because each letter of the name leads to a new place.
ways:
  - name: Compare all pairs
    time: O(n × s)
    note: The claps from one child for a name are the length of their shared beginning. Good for testing.
  - name: Map of beginnings
    time: O(total length of all beginnings)
    note: Count each beginning as a text in a map. This is fine for short names, but very slow for a few long ones.
  - name: Sorted names
    time: O(s × log n)
    note: After sorting, names with the same beginning stand next to each other. With the shared lengths of neighbours and a stack, you can add everything up.
  - name: Tree of letters
    time: O(s)
    note: Two simple walks.
tips:
  - Ask what each place of the tree should know. Often it is just a count.
  - Give the places numbers and store the children in one flat list. This is much faster than many small objects.
  - Test with two equal names, and with a name that is the beginning of another one.
twists:
  - change: Only the other children clap, not the child whose name is read.
    then: Subtract the length of the name from each sum.
  - change: Names are also read backwards.
    then: Build a second tree with the backward names.
  - change: Children leave during the game.
    then: Walk along the name of the child, and lower each number by 1.
practice:
  name: Sum of Prefix Scores of Strings
  url: https://leetcode.com/problems/sum-of-prefix-scores-of-strings/
bug:
  hints:
    - In the samples, all names are different.
    - Two children are called "mia". How many children clap after the first letter?
  broken: 'for (const name of new Set(names)) insert(name)'
  fixed: 'for (const name of names) insert(name)'
  why: Children with the same name all clap. The broken line puts each name into the tree only once, so some claps are missing.
---
In a kindergarten, `n` children play a game with their names. The teacher takes a card with one of the names and reads it out slowly, letter by letter.

After each letter, every child whose name begins with the letters so far claps once. If a name does not fit any more, this child is quiet until the next card. This also happens if the name has already ended but the teacher goes on reading.

The teacher reads the cards of all children. How many claps are there for each name?

## Input

The first line has `n`. Each of the next `n` lines has the name of one child.

## Output

Print the number of claps for each name, in the order of the input, one on each line.

## Limits

- `1 ≤ n ≤ 100,000`
- all names together have at most `500,000` letters
- each name has at least one letter, and all letters are from `a` to `z`
