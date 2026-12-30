---
title: Read from both sides
level: hard
topic: tries
added: 2026-12-30T07:20:00+06:00
summary: Put two boards next to each other so that the sign reads the same forwards and backwards. How many ways are there?
time: 2
memory: 256
samples: 2
notes:
  - The signs are "racecar", "steppets" and "petsstep".
  - Neither "gostop" nor "stopgo" reads the same from the other side.
hints:
  - Take the word "race" as the first board. Which words can come second? How must their end look?
  - The end of the second word must be the first letters of the first one, backwards. So write all words backwards into a tree of letters, and walk through it with the first word.
  - Three things can happen. Both words end together, or the second word ends first, or the first one does. In the last two cases, letters are left over, and they must read the same from both sides themselves.
quiz:
  options: [greedy, segment-trees, union-find]
  tell: >-
    Many words are compared with many others, letter by letter from one end. Words that begin in the same way should share this work.
thinking:
  limits: >-
    There are up to 20,000 words with up to 40 letters. To test all 400 million pairs takes many billions of steps.
  slow: >-
    Join each word with each other one, and check if the result reads the same backwards.
  pattern: >-
    The outer letters of the sign must fit together, the first with the last, the second with the one before it, and so on. This is a walk along the first word and the second one backwards at the same time.
  build: >-
    Write each word backwards into a tree of letters. Each node counts the words that end there. It also counts the words that go on there and whose remaining letters read the same from both sides. Then walk through the tree with each word. If a word ends at a node on the way and the rest of your word reads the same from both sides, count it. If your word is finished, count all words that end there and all longer ones with a good rest.
  corners: >-
    A board cannot be put next to itself. This would only be counted if a word reads the same backwards, so take one away there. The order of the two boards matters, so two words can give two signs. A rest of one letter always reads the same.
complexity:
  time: O(n × L²)
  space: O(n × L)
  why: Here L is the length of a word. For each place in a word, you check if the rest reads the same from both sides, which takes up to L steps. The tree has at most one node for each letter.
method:
  name: Meet from both ends
  spot:
    - Pairs of words must form something symmetric
    - The start of one word meets the end of another
    - All pairs are too many
  steps:
    - Write all words backwards into a tree.
    - Prepare counts for the words that go on at each node.
    - Walk with each word and count the shorter partners.
    - Add the longer partners at the end of the walk.
  why: >-
    A sign from the words A and B reads the same from both sides if its outer letters fit together, as far as the shorter word goes, and the middle part, which belongs only to the longer word, reads the same by itself. The walk with A through the backward words checks exactly the outer letters. If B is shorter or equally long, its end is on the way, and the rest of A is the middle part. If B is longer, the walk ends inside B, and the rest of B is the middle part, which was checked when B was written into the tree. So each good pair is counted once and in only one of the cases.
ways:
  - name: Try all pairs
    time: O(n² × L)
    note: Good for up to about 1,000 words.
  - name: Cut each word in two
    time: O(n × L²)
    note: Put all words into a map. For each cut, if one part reads the same from both sides, look up the other part backwards. This is shorter to write than a tree.
  - name: Tree of backward words
    time: O(n × L²)
    note: One walk for each word finds all partners together.
tips:
  - Before you write code, list the cases by length. First word longer, both equal, second word longer.
  - Test with words like "a", "aa" and "aaa". Every pair fits, and mistakes in the count show at once.
  - You can find all places with a good rest faster with a special method for symmetric parts, but for short words the simple check is enough.
twists:
  - change: The boards may also be turned over, so that a word is read backwards.
    then: For each pair, both directions of the words are possible. Put the words into the tree in both directions, and take care not to count a pair twice.
  - change: Print the longest sign that is possible.
    then: Keep the longest word with a good rest at each node in place of a count.
  - change: You may use three boards.
    then: Then there are many more cases. For each good middle word, look for two outer ones that fit around it.
practice:
  name: Palindrome Pairs
  url: https://leetcode.com/problems/palindrome-pairs/
bug:
  hints:
    - In the samples, the second word is never longer than the first one.
    - The words are "top" and "spot". Which sign can you make?
  broken: 'pairs += ends[node]'
  fixed: 'pairs += ends[node] + longer[node]'
  why: The broken line only finds partners that are not longer than the first word. The sign "topspot" is missed.
---
Over the gate of a farm, there is a sign. It is made of thin wood, and the letters are cut out. So people read it from the street, and people on the farm read it from the other side, letter by letter in the opposite order.

The farmer has `n` boards with one word on each and wants to put two of them next to each other. There is no gap between them. The sign should read the same from both sides, letter by letter.

In how many ways can the farmer choose a left board and a right board?

## Input

The first line has `n`. Each of the next `n` lines has one word.

## Output

Print the number of ways.

## Limits

- `1 ≤ n ≤ 20,000`
- each word has from `1` to `40` letters from `a` to `z`
- all words are different
