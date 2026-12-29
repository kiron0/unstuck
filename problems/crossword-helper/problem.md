---
title: Crossword helper
level: medium
topic: tries
added: 2026-12-29T09:16:00+06:00
summary: Some letters of a crossword answer are missing. Count how many words of a list still fit.
time: 3
memory: 256
samples: 2
notes:
  - The words "lake" and "lane" fit the first pattern, and "lane" and "line" the second one. No word ends in "ose".
  - The words "tea" and "ten" fit "te?". With two missing letters, "tin" fits as well, but "pen" does not.
hints:
  - Without missing letters, how would you store the words, so that a search looks at each letter of the pattern only once?
  - In a trie, each letter leads from one node to the next. What can you do at a node when the next letter is missing?
  - Go on with every child of this node. There are at most two missing letters, so this happens at most twice. At the end of the pattern, count the nodes where a word ends.
quiz:
  options: [greedy, binary-search, stacks]
  tell: >-
    Many patterns are compared with the same long list of words. Words with the same beginning can share the work, and a missing letter only means that the way splits.
thinking:
  limits: >-
    100,000 words and 5,000 patterns make 500 million pairs. That is a lot, and each pair needs several letters. With a trie, one pattern reaches at most 26 × 26 branches, and each one is at most 20 letters long.
  slow: >-
    Compare each pattern with each word of the same length. Most of them already fail at the first letter, and thousands of words with the same first letter fail together.
  pattern: >-
    A known letter leaves exactly one way in the trie, and a missing one leaves up to 26. Because there are at most two missing letters, the number of open ways stays small. And if the known letters come first, only a few nodes are left when the way splits.
  build: >-
    Put all words into a trie and mark the nodes where a word ends. For each pattern, use a function with a node and a place in the pattern. If the pattern is over, return 1 if a word ends here, and 0 if not. If the letter is known, go to its child, or return 0 if there is none. If it is missing, add up the results of all children.
  corners: >-
    The end of the pattern is not enough, a word must end there as well. Otherwise "la" would find "lake". A pattern can have only missing letters, like "??". It then counts all words with two letters.
complexity:
  time: O(d + q × 26² × l)
  space: O(26 × d)
  why: All words together have `d` letters, and each one makes at most one node. Each of the q patterns splits at most twice, and each way has at most l letters.
method:
  name: Split the way in a trie
  spot:
    - Many patterns are searched in one fixed list of words
    - Some letters can be anything
    - There are only a few of these free letters
  steps:
    - Store all words in a trie, and mark the ends.
    - Follow the known letters.
    - At a free letter, go into all children.
    - At the end, check the mark and add up.
  why: >-
    Each word has exactly one way from the root to its end. The search follows this way if and only if each letter of the word is equal to the letter in the pattern, or this letter is missing. So every fitting word is reached, and none is reached twice. If the word is longer than the pattern, the search stops before its end, and no mark is there.
ways:
  - name: Compare every pattern with every word
    time: O(q × d)
    note: Group the words by length first. Then it is fine for smaller lists.
  - name: Store each word with holes in a map
    time: O(d × l² + q × l)
    note: For each word, store all versions with up to two missing letters. Very fast questions, but up to 200 entries for each word.
  - name: A trie with splits
    time: O(d + q × 26² × l)
    note: Little memory, and in practice far fewer steps, since most branches end early.
tips:
  - Keep the check for the end of the pattern and the mark for the end of a word apart. They are two different things.
  - A flat array with 26 places for each node is faster than many small objects.
  - Free letters at the end are cheap if each node knows how many words of each length are below it.
twists:
  - change: Any number of letters can be missing
    then: The splits can get too many. Then store the words of each length as sets of bits for each place and letter, and combine these sets.
  - change: A star stands for any number of letters
    then: At a star, either go on in the pattern, or go to a child and stay at the star. Remember which pairs you have visited.
  - change: New words come in between the patterns
    then: Nothing changes. A trie can grow at any time.
practice:
  name: Design Add and Search Words Data Structure
  url: https://leetcode.com/problems/design-add-and-search-words-data-structure/
bug:
  hints:
    - In the samples, all words of the list are as long as the patterns.
    - The pattern is over. Is this enough for a word?
  broken: 'if (at === pattern.length) return node > 0 ? 1 : 0'
  fixed: 'if (at === pattern.length) return ends[node]'
  why: The broken line counts every node that the pattern can reach. But a node can lie in the middle of longer words, without a word that ends there.
---
A crossword fan has a list with `n` words. For an answer in the crossword, some letters are already known, and at most two are missing. A pattern shows this, with a `?` for each missing letter. For example, `l?ne` can be `lane` or `line`.

A word fits a pattern if it has the same length and the same letters at all known places. For each of `q` patterns, count the words of the list that fit.

## Input

The first line has `n` and `q`. Each of the next `n` lines has one word. Then `q` lines follow, each with one pattern.

## Output

Print one line for each pattern, the number of words that fit.

## Limits

- `1 ≤ n ≤ 100,000`
- `1 ≤ q ≤ 5,000`
- All words are different and only have small letters from `a` to `z`
- Every word and every pattern has between `1` and `20` letters
- The words together have at most `500,000` letters
- Every pattern has at most two `?`
