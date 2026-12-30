---
title: The shop that guesses
level: medium
topic: tries
added: 2026-12-30T15:30:00+06:00
summary: You type the first letters, and the shop shows its best sellers that begin like this. Find the top three each time.
time: 2
memory: 512
samples: 2
notes:
  - Four things begin with ca. The candle was sold 80 times, the cable 55 times and the card 20 times, and the cap only 12 times. Only one thing begins with cap. No thing begins with x.
  - The two teas were sold equally often, so the one that comes first in the alphabet is shown first.
hints:
  - For one question, you could go through all things and keep those that begin with the typed letters. What gets repeated when there are many questions?
  - Things with the same beginning can share it. Put all names into a tree where each step is one letter. Then a question walks down only as many steps as it has letters.
  - At the end of the walk, there can still be thousands of things below. So store the answer at each place of the tree. What is the easiest order of adding things, if each place should keep the first three that come by?
quiz:
  options: [hashing, stacks, number-theory]
  tell: >-
    Many questions about words with the same beginning. A tree of letters shares the beginnings, and each place in it can hold a ready answer.
thinking:
  limits: >-
    All names together have up to 200,000 letters, and so do all questions. Work for each letter is fine, but work for each pair of a name and a question is not.
  slow: >-
    For each question, look at all names and sort the ones that fit. With 20,000 names and 20,000 questions, that makes 400,000,000 comparisons before sorting.
  pattern: >-
    The answer only depends on the beginning, and there are at most as many different beginnings as letters. So the answers for all beginnings can be prepared.
  build: >-
    Sort the things by the number of sales, and by name if these are equal. Then add them to the tree in this order. On the way down, each place that does not have three names yet gets the name. Because the best things come first, each place keeps its true top three. For a question, walk down letter by letter. If a step is missing, print a minus sign, and otherwise print the names at the last place.
  corners: >-
    A question can be longer than all names, or be a complete name itself. A name can be the beginning of another name. There can be fewer than three things. With equal sales, the alphabet decides, and not the order in the list.
complexity:
  time: O(L + n log n)
  space: O(L)
  why: L is the number of letters in all names and questions. Each letter is one step in the tree, and each place stores at most three names.
method:
  name: Answers stored in a tree of letters
  spot:
    - Many questions about the same beginnings
    - Only a few best results are shown
    - All words are known before the questions
  steps:
    - Sort the words from the best to the worst.
    - Add them to the tree one after another.
    - At each place, keep a word if there is still room.
    - Walk down for a question and read the stored answer.
  why: >-
    A word belongs to the answer of a beginning exactly if its way in the tree goes through the place of this beginning. All words come in order from the best to the worst. So when a word comes to a place that already holds three names, all three are better than the word, and it can never be shown there. When there is still room, fewer than three better words begin like this, so the word must be shown. This is why the first three names at each place are the right ones, and also in the right order.
ways:
  - name: Look at all names for each question
    time: O(n × q)
    note: Fine for a small shop.
  - name: Sort by the alphabet and search
    time: O(L log n) plus the size of the answers
    note: All names with one beginning stand together. But finding the best three among many needs another structure for ranges.
  - name: Tree of letters with stored answers
    time: O(L + n log n)
    note: Each question only costs its own letters.
tips:
  - Store numbers of words at the places instead of copies of the words. This saves a lot of memory.
  - A table from each beginning to its top three does the same if the names are short. For one very long name, it would need far too much memory.
  - Sort once with both rules, sales first and then the alphabet. After that, you never have to compare again.
twists:
  - change: Sales change while people are searching.
    then: Keep the best names at each place in a sorted form and update all places on the way of the changed name.
  - change: The user may mistype one letter.
    then: Walk down with two states, with and without a mistake, and join the answers of all places that you reach.
  - change: You want the top three with a certain part anywhere in the name.
    then: Beginnings are not enough. Put all endings of each name into the tree, or use a structure for parts of texts.
practice:
  name: Search Suggestions System
  url: https://leetcode.com/problems/search-suggestions-system/
bug:
  hints:
    - In the samples, equal sales happen only for things that are already in the right order.
    - What decides the order if two things were sold equally often?
  broken: 'things.sort((one, other) => other.sold - one.sold)'
  fixed: 'things.sort((one, other) => other.sold - one.sold || (one.name < other.name ? -1 : 1))'
  why: The broken line only compares the sales. Things with equal sales then stay in the order of the list, and not in the order of the alphabet. So the wrong ones can be shown, or the right ones in the wrong order.
---
A web shop sells `n` different things. While you type into its search box, it guesses what you want. After each letter, it shows the best sellers whose names begin with the letters that you have typed so far.

It shows at most three of them, the one that was sold most often first. If two things were sold equally often, the one that comes first in the alphabet is shown first.

For each of `q` typed texts, find out what the shop shows.

## Input

The first line has `n` and `q`. Each of the next `n` lines has the name of a thing and how often it was sold. Each of the next `q` lines has one typed text. All names and texts have only small letters from `a` to `z`.

## Output

For each typed text, print one line with up to three names in the right order. If no name begins with the text, print `-`.

## Limits

- `1 ≤ n, q ≤ 100,000`
- all names are different, and together they have at most `200,000` letters
- all typed texts together have at most `200,000` letters
- each thing was sold from `0` to `1,000,000,000` times
