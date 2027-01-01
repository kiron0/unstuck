---
title: Cut the banner from old papers
level: hard
topic: bitmask-dp
added: 2027-01-01T07:20:00+06:00
summary: Cut letters out of headlines to spell a word. Each headline is there many times. How few do you need?
time: 3
memory: 256
samples: 2
notes:
  - The headline "rain" gives a, and "send" gives s, e and n. Then "told" gives d and l. No two headlines have all six letters.
  - No headline has the letter z.
hints:
  - Which letters you already have is all that matters. In how many different states can the banner be?
  - Each of the m letters is there or still missing, so there are at most 2^m states. From one state, take any headline and fill in all the letters it can give.
  - Number the states so that each letter of the banner is one binary digit. Go through the numbers from small to large, and pass on the smallest number of papers. Since the order of the papers does not matter, only try headlines that have the first missing letter.
quiz:
  options: [backtracking, greedy, hashing]
  tell: >-
    A small set of at most 15 things has to be covered, and each choice covers several of them. Then remember the best result for each subset.
thinking:
  limits: >-
    The banner has at most 15 letters. So there are only 32,768 sets of finished letters. With 50 headlines for each set, this is less than 2,000,000 tries. The short banner is the hint.
  slow: >-
    Try all combinations with one paper, then with two papers, then with three, until one of them is enough.
  pattern: >-
    Always taking the headline with the most useful letters can go wrong. But two different choices that fill the same places are equally good for the future. So keep only the best one for each set of filled places.
  build: >-
    Let fewest[set] be the smallest number of papers for a set of filled places. It is 0 for the empty set. For each set that can be reached, find the first missing letter. For each headline that has it, go through its letters. Each letter fills one place that is still empty and wants this letter. The new set gets the value plus 1 if this is better.
  corners: >-
    If the banner has the same letter twice, one letter from a paper fills only one of the places. If a letter is in no headline, print -1. A headline can be used several times, because there are enough copies of each paper.
complexity:
  time: O(2^m × n × w × m)
  space: O(2^m)
  why: For each set and each headline, each of its w letters looks for an empty place among the m places. In practice, far fewer sets are reached.
method:
  name: Best result for each set of filled places
  spot:
    - A target with at most about 15 parts
    - Each choice fills several parts at once
    - The fewest choices are wanted
  steps:
    - Give each part of the target one binary digit.
    - Start with the empty set and 0 choices.
    - From each set, try the choices that fill the first empty part.
    - Read the answer at the full set.
  why: >-
    Filling places only adds binary digits, so a new set always has a larger number than the old one. If the sets are visited in rising order, the value of a set is final when its turn comes. In the best solution, some paper has to give the letter for the first empty place. The papers can be used in any order, so you may take this one next. That is why it is enough to try the headlines with this letter. If a letter can go to one of several equal places, it does not matter which one you choose, because the places want the same letter. So nothing is lost if you always take the first empty one.
ways:
  - name: Combinations of growing size
    time: exponential
    note: Good for testing with a short banner.
  - name: Search in waves
    time: O(2^m × n × w × m)
    note: The same sets, but visited by the number of papers. You can stop as soon as the full set appears.
  - name: Table over sets
    time: O(2^m × n × w × m)
    note: One loop over all numbers up to 2^m.
tips:
  - If one limit is as small as 15 or 20, think of all subsets.
  - When the order of choices does not matter, fix it. Here, the next paper always fills the first gap.
  - Test a word with double letters. Many solutions fail there.
twists:
  - change: There is only one copy of each paper.
    then: Go through the papers one after another in an outer loop, and use each one once for all sets, from the old values.
  - change: Each paper has a price.
    then: Add the price in place of 1. Everything else stays the same.
  - change: The banner has 100 letters.
    then: Sets are not possible any more. Count how many of each kind of letter are missing, but even this is hard in general.
practice:
  name: Stickers to Spell Word
  url: https://leetcode.com/problems/stickers-to-spell-word/
bug:
  hints:
    - In the samples, all letters of the banner are different.
    - The banner is "aa", and the only headline is "a". Which places can the second paper fill?
  broken: 'const place = banner.indexOf(letter)'
  fixed: 'const place = banner.findIndex((wanted, i) => wanted === letter && !((next >> i) & 1))'
  why: The broken line always finds the first place for a letter, even if it is filled already. Then the second place for the same letter stays empty.
---
For a birthday, you want to glue a word on a banner. You cut out the letters from the headlines of old papers.

There are `n` different headlines, and you have a big pile of copies of each paper. If you take a paper, you can cut out each letter of its headline once and use it anywhere in the word. Letters that you do not need are thrown away.

How many papers do you have to cut at least?

## Input

The first line has `n`. The second line has the word for the banner. Each of the next `n` lines has a headline, written as one word.

## Output

Print the smallest number of papers, or `-1` if the word cannot be made.

## Limits

- `1 ≤ n ≤ 50`
- the word for the banner has from `1` to `15` letters
- each headline has from `1` to `10` letters
- all letters are from `a` to `z`
