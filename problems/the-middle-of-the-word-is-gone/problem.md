---
title: The middle of the word is gone
level: hard
topic: tries
added: 2027-01-02T13:18:00+06:00
summary: You can read the beginning and the end of a word. Which newest word of the list fits?
time: 2
memory: 256
samples: 2
notes:
  - The second word begins with "sa" and ends with "l". No word begins with "b" and ends with "l". The first word is "boat", and it begins with "bo" and ends with "at".
  - The word "a" begins with "a" and also ends with "a". No word ends with "b".
hints:
  - A tree of letters finds all words with a given beginning. How could you find all words with a given end?
  - Now you need both at once. Can you write the end and the beginning of a word as one single text?
  - For the word "sail", look at the texts "sail#sail", "ail#sail", "il#sail" and "l#sail". What does a question with the end "il" and the beginning "sa" look like in this form?
quiz:
  options: [hashing, strings, binary-search]
  tell: >-
    Questions about beginnings are walks in a tree of letters. And an end can be turned into a beginning, if you write it in front.
thinking:
  limits: >-
    There are up to 10,000 words and 10,000 questions, so 100,000,000 comparisons are too many. But each word has at most 7 letters, so a few dozen steps for each word are fine.
  slow: >-
    For each question, go through the list from the newest word to the oldest one, and check both ends.
  pattern: >-
    Two conditions become one if you join them into one text, with a mark in between that is not a letter.
  build: >-
    Put each word into a tree of letters several times. For each of its ends, take this end, then a mark, and then the whole word. Write the number of the word at each point that you pass, and replace older numbers. For a question, walk along the known end, the mark and the known beginning. If the walk breaks off, no word fits. Otherwise, the number at the last point is the newest word.
  corners: >-
    The beginning and the end can share letters, or both can be the whole word. Every newer word must replace the older number. The same word can be in the list more than once. A known part can be longer than all words.
complexity:
  time: O(n × L² + q × L)
  space: O(n × L²)
  why: Each word has L ends, and each of them gives a walk with at most 2 × L + 1 steps.
method:
  name: End, mark, beginning
  spot:
    - Two conditions on the same word
    - One is about the beginning and one about the end
    - The words are short
  steps:
    - Write each end in front of the word.
    - Put a mark in between.
    - Store the newest number at every point.
    - Walk along end, mark and beginning.
  why: >-
    Take a question with the beginning b and the end e. A word fits if e is one of its ends and b is one of its beginnings. If e is an end of the word, then the text e, mark, word was put into the tree. And if b is a beginning of the word, the walk along e, mark, b is a beginning of this text. So the walk of the question passes only points on this way. The other way round, suppose a stored text begins with e, mark, b. The mark appears only once in each text, so the part before it is exactly e, and the word after it begins with b. So the words that passed the last point are exactly the words that fit. The last number written there is the newest one.
ways:
  - name: Check all words
    time: O(q × n × L)
    note: Good for testing.
  - name: A map for all pairs
    time: O(n × L²)
    note: Store the number of each word for each pair of a beginning and an end. Short code, but each key is a text.
  - name: One tree with a mark
    time: O(n × L²)
    note: Common parts are stored only once.
  - name: Two trees
    time: O(q × n)
    note: One tree for beginnings and one for ends, each with lists of numbers. For a question, walk through both lists from the back. This saves memory, but it can be slow.
tips:
  - A mark that never appears in the words can join two texts without mistakes.
  - If only the newest or best item is wanted, store it at each point of the tree.
  - Short words allow you to store all their parts.
twists:
  - change: You want the number of words that fit.
    then: Count at each point how many words have passed it.
  - change: The two known parts may not share letters.
    then: Then the length matters. Store a list of numbers for each length at the last point, or check the newest words one by one.
  - change: The words are very long.
    then: Sort the words once from the front and once from the back. Then each question is a rectangle in a grid of places.
practice:
  name: Prefix and Suffix Search
  url: https://leetcode.com/problems/prefix-and-suffix-search/
bug:
  hints:
    - In the samples, at most one word fits to each question.
    - Put the same word into the list two times, and ask for it. Which number should come out?
  broken: 'if (newest[point] === 0) newest[point] = number'
  fixed: 'newest[point] = number'
  why: A newer word must replace an older one. The broken line keeps the oldest word at each point.
---
You have an old list of `n` words. The newest words are at the end of the list.

Somebody finds torn pieces of paper. On each of them, you can read only the first letters and the last letters of a word. You want to know which word it was.

For each piece, find a word in the list that begins with the first part and ends with the second part. The two parts can share letters in the word. For example, `ana` begins with `an` and ends with `na`. If more than one word fits, take the newest one.

## Input

The first line has `n` and `q`. Then `n` lines follow with one word each. After that, `q` lines follow with the two parts of one piece, first the beginning and then the end.

## Output

For each piece, print the number of the word in the list, from 1 to `n`. If no word fits, print 0.

## Limits

- `1 ≤ n, q ≤ 10,000`
- all words and parts have from 1 to 7 small letters
