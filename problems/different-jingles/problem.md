---
title: Different jingles
level: hard
topic: strings
added: 2026-12-29T13:17:00+06:00
summary: A radio station cuts jingles out of one long melody. How many different ones with at least k notes are there?
time: 2
memory: 256
samples: 2
notes:
  - The different parts are a, b, ab, ba, aba, bab and abab. The part ab appears twice, but counts once.
  - The parts with at least two notes are aa and aaa.
hints:
  - How many parts does a melody have, if you count equal ones again? And how many of them end at a certain note?
  - Add the notes one by one. Only parts that end at the new note can be new. If some part that ends here has appeared before, what about all shorter parts that end here?
  - So for each new note, you need only one number, the length of the longest ending that has appeared before. A suffix automaton gives it while it grows. Each of its states stands for endings of neighbouring lengths that always appear at the same places.
quiz:
  options: [greedy, graphs, bitmask-dp]
  tell: >-
    The question is about all parts of one text, and equal parts count only once.
thinking:
  limits: >-
    A melody with 100,000 notes has 5 billion parts. So you cannot even list them, and you must count many at once.
  slow: >-
    Put all parts into a set. This stores about n³ / 6 letters in total. Already 2,000 notes are too many.
  pattern: >-
    All parts that end at the same places in the melody belong together. For such a group, the lengths have no gaps, from some shortest one to a longest one. There are fewer than 2n groups, and a suffix automaton has exactly one state for each of them.
  build: >-
    Build the automaton note by note. Each state stores the length of its longest part, a link to the state of the next shorter group, and its next states for each note. A state then holds all lengths from the length of its link plus 1 up to its own length. With the limit k, count only the lengths from k on, and add this up for all states.
  corners: >-
    A state whose longest part is shorter than k gives 0, and not a negative number. If k is larger than the melody, the answer is 0. The start state stands for the empty part and is not counted. There can be up to 2n states, so make the arrays large enough.
complexity:
  time: O(n)
  space: O(n × a)
  why: Here a is the number of different notes. Each note adds at most two states, and the walks along the links are paid for by earlier steps.
method:
  name: A suffix automaton
  spot:
    - Questions about all parts of a single text
    - Equal parts count once, or you need how often each part appears
    - The text is too long for a table of all pairs
  steps:
    - Add the letters one by one, with one new state for each.
    - Walk along the links, and add the new letter wherever it is missing.
    - If a found state also holds longer parts, split it with a copy.
    - Read the answer from the lengths of the states and their links.
  why: >-
    Take all parts that end at the same places. If a long one and a short one belong to this group, then each length between them belongs to it as well, because the ending places can only become more when a part gets shorter. So each group is a range of lengths. The link leads to the group with the next shorter endings, and its longest part is just one note shorter than the shortest one here. That is why the lengths of a state and its link are enough to count.
ways:
  - name: A set with all parts
    time: O(n³)
    note: For checking, up to about 200 notes.
  - name: Sort all endings, and compare neighbours
    time: O(n log² n)
    note: Each ending gives its length minus what it shares with the ending before it. This is the suffix array.
  - name: A suffix automaton
    time: O(n)
    note: Short code, but it takes time to understand. It can also grow while the text comes in.
tips:
  - Learn the code for one new letter in three parts, namely a new state, the walk, and the split. The rest is only counting.
  - The melodies aaaa and abcd are good tests. The first one has 4 different parts, and the second one has 10.
  - The answer can be about 5 billion, so use 64 bits.
twists:
  - change: How often does each part appear?
    then: Give each state 1 if it is not a copy, and add these numbers up along the links, from long to short.
  - change: Which is the longest part that appears at least twice?
    then: It is the longest state with a count of 2 or more. The length of the link of the last state is not enough.
  - change: What is the k-th part in the order of a dictionary?
    then: Count for each state how many ways lead on from it, and walk from the start.
practice:
  name: Distinct Substrings
  url: https://cses.fi/problemset/task/2105
bug:
  hints:
    - In the samples, k is at most 2.
    - The longest part of a state is shorter than k - 1. What does this state add then?
  broken: 'jingles += length[state] - shorter'
  fixed: 'jingles += Math.max(0, length[state] - shorter)'
  why: The broken line subtracts something for states whose parts are all much too short. Such a state must simply add nothing.
---
A radio station owns one long melody. It is written as a row of small letters, and each letter is a note.

A jingle is a part of this melody, some notes that stand directly one after another. The station wants jingles with at least `k` notes. Two jingles are the same if they have the same notes in the same order, no matter where they were cut out.

How many different jingles are there?

## Input

The first line has the melody. The second line has `k`.

## Output

Print the number of different jingles with at least `k` notes.

## Limits

- the melody has from `1` to `100,000` letters from `a` to `z`
- `1 ≤ k ≤ 100,000`
