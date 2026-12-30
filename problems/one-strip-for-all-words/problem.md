---
title: One strip for all words
level: hard
topic: bitmask-dp
added: 2026-12-30T17:30:00+06:00
summary: A printer writes letters on one strip of paper. Find the shortest strip that contains each of the given words.
time: 2
memory: 256
samples: 2
notes:
  - The strip planternest has 11 letters. It contains plant, lantern and ernest, each one in one piece.
  - The words share no letters at their ends, so they stand one after another.
hints:
  - Take only two words. In which order do you put them, and how many letters can they share?
  - The length of the strip is the sum of all word lengths minus all shared letters. So you look for the order that shares as many letters as possible between neighbours.
  - Trying all orders is too slow. But for the next word, only two things matter. Which words are on the strip already, and which one is the last?
quiz:
  options: [strings, tries, greedy]
  tell: >-
    There are very few words, and their order decides everything. For such a small number, you can keep the best result for each set of used words together with the last one.
thinking:
  limits: >-
    There are at most 14 words. There are 87,178,291,200 orders of them, but only 16,384 sets. With a last word for each set, that makes 229,376 situations, which is easy.
  slow: >-
    Try all orders of the words and join neighbours as tightly as possible. This works for up to 8 or 9 words.
  pattern: >-
    The rest of the strip does not depend on the order in which the used words came. It only depends on the last one, because only its end can be shared with the next word.
  build: >-
    First remove double words and words that are inside of another word. They cost nothing. For each pair, find the largest number of letters that are both the end of the first word and the start of the second one. Then go through all sets of words. For each last word, the best strip is the best strip of the set without it, for each possible word before, plus the letters that are new. The answer is the smallest number for the full set.
  corners: >-
    A word can be hidden in the middle of another one, and then it must be removed. The same word can be given twice. With one word left, the answer is its length. Always taking the pair that shares most is not always the best choice.
complexity:
  time: O(2ⁿ × n² + n² × w²)
  space: O(2ⁿ × n)
  why: Each of the 2ⁿ × n situations looks at up to n words before. The shared letters of each pair are found once, with w letters in a word.
method:
  name: Best order with sets and the last item
  spot:
    - At most about 20 items
    - The order of all items is wanted
    - The cost depends only on neighbours
  steps:
    - Remove items that others already cover.
    - Work out the cost for each pair of neighbours.
    - Store the best result for each set and last item.
    - Add one item at a time, and read the full set at the end.
  why: >-
    After the removal, no word is inside of another one. So on a shortest strip, the words that start earlier also end earlier, and this gives them a clear order. Each word then adds only the letters after the end of the word before. Nothing more can be shared, because an earlier word ends even earlier. So the length of the strip is the sum of these new letters for neighbours. For a set and a last word, the best strip must contain a best strip for the set without this word and the word before, since a shorter one could replace it. So the table holds the right numbers for all sets.
ways:
  - name: Try all orders
    time: O(n!)
    note: Good for testing with up to 8 words.
  - name: Always join the pair that shares most
    time: O(n³)
    note: Fast and often good, but not always the shortest. It is only safe as a quick guess.
  - name: Table over sets and last words
    time: O(2ⁿ × n²)
    note: Always right, and fast enough for about 18 words.
tips:
  - Clean the input before the main work. Two short lines at the start can save a lot of special cases later.
  - Count what is new, not what is shared. Then you add only positive numbers and look for the smallest sum.
  - When you see a limit like 14 or 20 for the number of items, think of sets as numbers. Each bit tells whether an item is used.
twists:
  - change: Print the strip itself.
    then: Store the word before for each situation and go back from the best end. Then join the words.
  - change: The strip is closed to a ring.
    then: Fix the first word, and add the letters between the last word and this one at the end.
  - change: Words may also be printed backwards.
    then: Give each word two forms. The table has an entry for each set, last word and form.
practice:
  name: Find the Shortest Superstring
  url: https://leetcode.com/problems/find-the-shortest-superstring/
bug:
  hints:
    - In the samples, no word is a part of another one.
    - The words are cart and ar. How long must the strip be?
  broken: 'const words = [...new Set(list)]'
  fixed: 'const words = [...new Set(list)].filter((word, _, all) => !all.some((other) => other !== word && other.includes(word)))'
  why: The broken line removes only double words. A word in the middle of another one is already on the strip, but the table still puts it behind or in front and adds letters for it.
---
A shop has an old label printer. It prints one long strip of letters without spaces.

The shop needs `n` words on the strip. Each word must appear somewhere on it in one piece. The words may overlap and share letters. For example, the strip `seasonal` contains the words `sea`, `season` and `onal`.

Paper is expensive. How many letters does the shortest strip have that contains all the words?

## Input

The first line has `n`. Each of the next `n` lines has one word with small letters from `a` to `z`.

## Output

Print one number, the number of letters on the shortest strip.

## Limits

- `1 ≤ n ≤ 14`
- each word has from `1` to `50` letters
- the same word can appear more than once
