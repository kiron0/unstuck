---
title: A word that ends right now
level: hard
topic: tries
added: 2027-01-02T16:12:00+06:00
summary: A parrot says one letter after the other. After each letter, which is the longest word that ends there?
time: 1
memory: 256
samples: 2
notes:
  - After "t", "e", "a" the word "tea" ends. After the next letter "r", the longest word at the end is "tear". The last letter "s" ends no word.
  - The word "on" ends after the third letter. Nothing else ends anywhere.
hints:
  - Only the last letters are important. How far back do you have to look at most?
  - If you start at the newest letter and walk back, you read each word from its end. How should the words be stored for this?
  - Put all words backwards into one tree of letters. After each new letter, walk back through the text and down in the tree at the same time. When can you stop?
quiz:
  options: [strings, hashing, two-pointers]
  tell: >-
    Many words are compared with the same letters at once. Words with the same end should share the work.
thinking:
  limits: >-
    There are up to 2,000 words and 40,000 letters. Comparing each word after each letter would take up to 80,000,000 comparisons of words, and each has up to 200 letters. But one walk back has at most 200 steps.
  slow: >-
    After each letter, test for every word if the text ends with it.
  pattern: >-
    All questions are about the end of the text. So read everything backwards, and an end becomes a beginning. Beginnings are what a tree of letters is good at.
  build: >-
    Put each word into the tree, from its last letter to its first one. Mark the place where a word is complete. After each new letter, start at the root and take the newest letter, then the one before it, and so on. Each time you come to a mark, write down how many letters you have walked. Stop if the tree has no branch for the next letter, or if the text has no more letters. The last number you wrote down is the longest word.
  corners: >-
    One word can be the end of another one, as "ear" and "tear". So you must not stop at the first mark. At the beginning of the text, there are fewer letters than in a long word. If no mark is found, the answer is 0.
complexity:
  time: O(t + m × w)
  space: O(t)
  why: Here t is the number of letters in all words, m is the length of the text, and w is the length of the longest word.
method:
  name: A tree of backward words
  spot:
    - Letters arrive one by one
    - Many words could end at each moment
    - Words are short, the text is long
  steps:
    - Put all words backwards into a tree.
    - After each letter, walk back in the text.
    - Walk down in the tree at the same time.
    - Remember the last mark you pass.
  why: >-
    Take the last k letters of the text and read them backwards. The walk reaches depth k in the tree exactly if some word ends with these k letters. There is a mark at this place exactly if these k letters are a whole word. So the walk passes a mark for each word that ends at the newest letter, from the shortest to the longest. The last mark belongs to the longest one. If the tree has no branch for the next letter, then no word ends with so many letters of the text. All longer words that end here would need this branch too, so it is right to stop.
ways:
  - name: Compare each word
    time: O(m × t)
    note: Good for testing.
  - name: Backward tree
    time: O(t + m × w)
    note: Simple, and fast because words are short.
  - name: Tree with suffix links
    time: O(t + m)
    note: The machine of Aho and Corasick never walks back in the text. Use it if the words are very long.
tips:
  - If a question is about ends, turn the words around and use a tree for beginnings.
  - A tree can answer "is there any word" and "which is the longest" in the same walk.
  - Keep a tree with many nodes in flat number lists. This is faster than many small objects.
twists:
  - change: You only want to know if any word ends at each letter.
    then: Stop at the first mark. This is often much faster.
  - change: You want to know how many of the words end there.
    then: Count the marks on the walk.
  - change: The text has 10,000,000 letters and the words are long.
    then: Use the machine with suffix links, so each letter costs only a few steps.
practice:
  name: Stream of Characters
  url: https://leetcode.com/problems/stream-of-characters/
bug:
  hints:
    - In the samples, never do two words end at the same letter.
    - Take the words "ear" and "tear", and let the parrot say "tear". Which word is the answer after the last letter?
  broken: 'if (complete[node]) return back'
  fixed: 'if (complete[node]) longest = back'
  why: The walk back meets short words first. The broken line stops there, and so it finds the shortest word in place of the longest one.
---
A parrot knows `n` words. All day long, it says one letter after the other, without any pause. Sometimes, the last letters together are one of its words.

After each letter, you want to know which of the words has just ended. If there are several, take the longest one.

For each letter, print the length of this word. If no word ends at this letter, print 0.

## Input

The first line has `n`. Then `n` lines follow with one word each. The last line has all the letters that the parrot says.

All letters are small letters from `a` to `z`, and all words are different.

## Output

Print one number for each letter of the last line, in one line.

## Limits

- `1 ≤ n ≤ 2,000`
- each word has from `1` to `200` letters
- the parrot says from `1` to `40,000` letters
