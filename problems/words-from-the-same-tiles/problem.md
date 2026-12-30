---
title: Words from the same tiles
level: easy
topic: hashing
added: 2026-12-30T23:20:00+06:00
summary: Children lay words with letter tiles. Which words need exactly the same tiles, only in another order?
time: 1
memory: 256
samples: 2
notes:
  - The words stone, notes and onset need the same tiles. So do art and rat. The word tree is alone, so there are three groups.
  - No two words need the same tiles. All groups have one word, and the first one is ink.
hints:
  - How could you check on paper whether two words need the same tiles?
  - It would help if all words of a group had one common name. How can you rearrange the letters of each word so that the same result comes out for the whole group?
  - Sort the letters of each word. Words with the same tiles become the same text. Use this text as a key in a map, and store the group there.
quiz:
  options: [two-pointers, tries, union-find]
  tell: >-
    Things count as equal although they look different. If you find one name that all equal things share, a map can collect them in one walk.
thinking:
  limits: >-
    There are up to 50,000 words, so there are more than 1,000,000,000 pairs. You cannot compare each word with each other word. You have to find the group of a word directly.
  slow: >-
    Compare each new word with one word of each group. Cross out equal letters and see whether something is left. This works for about 1,000 words.
  pattern: >-
    The order of the letters does not matter, so take the order away. After sorting, two words are equal exactly if they need the same tiles.
  build: >-
    Go through the words from the first to the last. Sort the letters of the word and look up the result in a map. If it is new, start a group with this word as the first one. Otherwise, add 1 to the group. At the end, go through all groups and find the largest one.
  corners: >-
    A letter can appear several times, and then the number of tiles matters. The same word can be laid twice, and it counts twice. If groups are equally large, the one that began earlier wins, so replace the best group only by a larger one.
complexity:
  time: O(S log L)
  space: O(S)
  why: S is the number of all letters, and L is the length of the longest word. Sorting the letters of all words takes the most time.
method:
  name: One name for all equal things
  spot:
    - Different looks count as the same thing
    - You need groups or the number of groups
    - There are too many items to compare pairs
  steps:
    - Decide what does not matter.
    - Rearrange each item so that this difference is gone.
    - Use the result as a key in a map.
    - Collect the items for each key.
  why: >-
    Sorting only moves letters, so the sorted text of a word has exactly the same tiles as the word. If two words need the same tiles, then sorting puts these tiles into the same order, and both results are equal. If the results are equal, both words have the same tiles as this one text, so they also have the same tiles as each other. This means that the keys are equal exactly if the words belong together.
ways:
  - name: Compare with one word of each group
    time: O(n² × L)
    note: Easy to understand, and good for testing.
  - name: Sort the letters
    time: O(S log L)
    note: Short, and fast enough for almost all cases.
  - name: Count the letters
    time: O(S)
    note: Use the 26 counts as the key, with a sign between them. This is better for very long words.
tips:
  - A good key must keep everything that matters and nothing else. Ask both questions for each key that you invent.
  - Sums and products of letters look clever, but different words can give the same number.
  - If you join counts to a text, put a sign between the numbers. Without it, 1 and 11 look the same as 11 and 1.
twists:
  - change: Two words also belong together if one needs just one more tile.
    then: Remove each letter from the sorted word once, look up the result, and join the groups.
  - change: The words come one after another, and after each one you want the largest group.
    then: The same map works. A group grows by 1 each time, so compare only this group with the best one.
  - change: The words are turned around in a ring instead of mixed.
    then: Use the smallest rotation of each word as its name.
practice:
  name: Group Anagrams
  url: https://leetcode.com/problems/group-anagrams/
bug:
  hints:
    - In the samples, no word needs the same letter twice, except tree.
    - Do the words to and too need the same tiles? What does the program think?
  broken: 'const name = [...new Set(word)].sort().join("")'
  fixed: 'const name = [...word].sort().join("")'
  why: A set keeps each letter only once. So the broken line only knows which letters a word has, and not how many of each. The words to and too get the same name, although too needs one more tile.
---
In a school, `n` children have boxes with letter tiles. Each child lays one word on the table.

Two words belong to the same group if they need exactly the same tiles, so the same letters and the same number of each letter. Only the order may be different.

How many groups are there, and which one is the largest?

## Input

The first line has `n`. Each of the next `n` lines has one word with small letters from `a` to `z`.

## Output

Print the number of groups, the number of words in the largest group, and the first word of this group in the order of the input. If several groups are equally large, take the one with the earliest first word.

## Limits

- `1 ≤ n ≤ 50,000`
- all words together have at most `500,000` letters
