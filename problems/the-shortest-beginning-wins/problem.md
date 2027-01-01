---
title: The shortest beginning wins
level: easy
topic: tries
added: 2027-01-01T16:10:00+06:00
summary: A list of short beginnings is given. Cut each word of a message down to the shortest one that fits.
time: 2
memory: 256
samples: 2
notes:
  - The word "windows" begins with "win" and also with "window". The shorter one wins. No beginning fits "bread", so it stays as it is.
  - A beginning can be a single letter. The word "apple" becomes "a".
hints:
  - How many pairs of a word and a beginning are there in the largest input? Comparing all of them is too much. What do many beginnings have in common?
  - Put all beginnings into one tree of letters. Each way from the top spells the start of some of them. How far do you have to walk with a word?
  - Mark the places in the tree where a beginning is complete. Walk down with the letters of the word, and stop at the first mark. If the next letter has no branch, the word stays as it is.
quiz:
  options: [hashing, two-pointers, stacks]
  tell: >-
    Many short texts are compared with the start of many other texts. A tree of letters shares the equal starts, so each word is read only once.
thinking:
  limits: >-
    There are up to 100,000 beginnings and 100,000 words, so there are 10,000,000,000 pairs. But all letters together are at most 1,000,000. A way that looks at each letter once is fast.
  slow: >-
    For each word, go through all beginnings, test which ones fit, and keep the shortest.
  pattern: >-
    The question is always about the start of a word. In a tree of letters, all starts of a word lie on one single way from the top, and the shortest one comes first.
  build: >-
    Add each beginning to the tree, letter by letter, and mark its last place. For each word, start at the top and follow its letters. At the first marked place, print the letters read so far. If there is no branch for the next letter, or the word ends, print the whole word.
  corners: >-
    The fitting part must start at the first letter of the word, not somewhere in the middle. A word can be equal to a beginning. A beginning can be longer than the word. The same beginning can be in the list twice.
complexity:
  time: O(L)
  space: O(L)
  why: L is the number of all letters. Each letter is read once, and each one makes at most one new place in the tree.
method:
  name: Walk a tree of letters to the first mark
  spot:
    - Many texts share their starts
    - The shortest or longest fitting start is asked
    - The total number of letters is limited
  steps:
    - Put all beginnings into a tree of letters.
    - Mark the place where each one ends.
    - Follow the letters of a word from the top.
    - Stop at the first mark, or when there is no branch.
  why: >-
    The place reached after some letters of a word stands for exactly these letters. So a mark at this place means that these letters are in the list, and no mark means that they are not. The walk visits the starts of the word in order, from short to long. For this reason, the first mark belongs to the shortest fitting beginning. If a branch is missing, no beginning in the list starts with the letters read so far and the next one. Then no longer start can fit either, and the walk can end.
ways:
  - name: Test all pairs
    time: O(n × L)
    note: Simple, but there are far too many pairs. Good for testing.
  - name: Set with all beginnings
    time: O(L × longest word)
    note: Look up each start of each word in a set. This is fine for short words, but one long word has many long starts.
  - name: Tree of letters
    time: O(L)
    note: Each letter is read once. Very long words are no problem.
tips:
  - When you add a beginning and meet a mark on the way, you can stop. A shorter one already fits all the same words.
  - Check the mark right after each step. Then the first mark is found without any comparing of lengths.
  - Store the branches in one large list with 26 numbers for each place. This is much faster than many small objects.
twists:
  - change: The longest fitting beginning should win.
    then: Do not stop at a mark. Remember the last mark you have seen, and use it when the walk ends. Then you must add all beginnings completely.
  - change: The endings of the words count instead of their beginnings.
    then: Turn all texts around, solve the same task, and keep the end of each word.
  - change: A part can be replaced anywhere in the word.
    then: Use a tree with links from each place to its longest shorter ending (Aho-Corasick).
practice:
  name: Replace Words
  url: https://leetcode.com/problems/replace-words/
bug:
  hints:
    - The broken code goes on after a letter without a branch. Where in the tree is it then?
    - Take the beginning "cat" and the word "scatter". The word does not begin with "cat". What does the code print?
  broken: 'if (place === 0) continue'
  fixed: 'if (place === 0) return word'
  why: Without a branch, the walk is over. The broken line starts again at the top, so it also finds beginnings in the middle of a word.
---
A club sends its messages by lamp signals, and each letter takes time. So the members agreed on a list of `n` beginnings.

A message has `m` words. If a word begins with one of the beginnings from the list, only this beginning is sent and the rest of the word is left out. If several of them fit, the shortest one is used. If none fits, the whole word is sent.

Print the message as it is sent.

## Input

The first line has `n` and `m`. Each of the next `n` lines has one beginning. The last line has the `m` words of the message, with one space between two words.

## Output

Print the `m` words that are sent on one line, with one space between two words.

## Limits

- `1 ≤ n ≤ 100,000` and `1 ≤ m ≤ 100,000`
- only the letters `a` to `z` are used
- all beginnings together have at most `500,000` letters
- all words together have at most `500,000` letters
