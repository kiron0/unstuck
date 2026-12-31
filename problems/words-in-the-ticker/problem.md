---
title: Words in the ticker
level: medium
topic: binary-search
added: 2026-12-31T00:30:00+06:00
summary: A long line of letters runs past. You pick some of them in order to form a word. How early can each word be complete?
time: 1
memory: 256
samples: 2
notes:
  - For old, take the letters at the places 3, 7 and 10. There is no p for cup. For cold, the c is at place 6 and the o at place 8, but no l comes after that. For tm, take the places 2 and 5.
  - The letters are all there, but they come in the wrong order.
hints:
  - If you form a single word, is it ever good to let a fitting letter pass and wait for a later one?
  - No, so always take the next fitting letter. Walking through the whole line for each word is too slow. What do you really want to know after each letter?
  - You want the first place of a certain letter after a certain place. Make a list of all places for each letter of the alphabet. The lists are sorted, so you can find the next place by halving.
quiz:
  options: [two-pointers, tries, dynamic-programming]
  tell: >-
    There are many questions about the same long text. Each step asks for the first value above a limit in a sorted list.
thinking:
  limits: >-
    The line has up to 200,000 letters, and there can be 100,000 words. Walking through the line for each word can take 20,000,000,000 steps. All words together have only 200,000 letters, so the work should depend on these.
  slow: >-
    For each word, walk through the line and take each letter that fits next. This is right, and it is fine for a few words.
  pattern: >-
    Most steps in the walk only skip letters that do not fit. If you know all places of each letter, you can jump over them.
  build: >-
    Walk through the line once, and add each place to the list of its letter. For a word, begin at place 0. For each letter, look at its list and find the first place that is larger than the current one, by halving the list. Move there. If there is no such place, the word is not possible. After the last letter, the current place is the answer.
  corners: >-
    A letter of the word may not appear in the line at all, so its list is empty. If a word has the same letter twice, the second one needs a later place, so search for a place that is larger and not equal. The same word can be asked several times.
complexity:
  time: O(n + S log n)
  space: O(n)
  why: S is the number of letters in all words. Each of them needs one search by halving.
method:
  name: Lists of places and the next one after a limit
  spot:
    - Many short words and one long text
    - The letters must keep their order but may have gaps
    - The text never changes
  steps:
    - Collect the places of each letter in a list.
    - Begin before the first place.
    - For each letter, find the first later place in its list.
    - Stop if there is none.
  why: >-
    Always taking the earliest fitting letter is best. Suppose that some other choice forms the word. Its first letter is not earlier than ours. If its first i letters end not earlier than ours, then its next letter lies after our current place as well, so our next place is not later than this one. So at each step we are at least as early as any other choice. If another choice completes the word, we complete it too, and not later. Halving works because each list of places is sorted from small to large.
ways:
  - name: Walk through the line for each word
    time: O(q × n)
    note: Two fingers. The best way for a single word.
  - name: Table with the next place of each letter
    time: O(26 × n + S)
    note: Each step is a single look, but the table is large.
  - name: Lists of places
    time: O(n + S log n)
    note: Little memory, and it works for any number of different signs.
tips:
  - Before you search by halving, say in words what you look for. Here, it is the first place that is larger than the current one.
  - Prepare what does not change. The long line is the same for all words, so work on it only once.
  - Give the search a clear result for nothing found. If the border ends at the length of the list, there is no such place.
twists:
  - change: The words come first, and then the line runs past only once.
    then: Let each word wait at its next letter. When a letter comes, move all words that wait for it to their next letter.
  - change: The line repeats without end.
    then: If no later place is found, take the first one of the list and count one more round.
  - change: You want the shortest stretch of the line that holds the word.
    then: Try each place of the first letter as a start, and look at where the word ends.
practice:
  name: Number of Matching Subsequences
  url: https://leetcode.com/problems/number-of-matching-subsequences/
bug:
  hints:
    - In the samples, no word has the same letter twice.
    - The line is to, and the word is too. Which place does the second o get?
  broken: 'if (list[middle] < place) low = middle + 1'
  fixed: 'if (list[middle] <= place) low = middle + 1'
  why: The broken line looks for the first place that is not smaller than the current one. If the same letter is needed again, this is the current place itself. So one letter of the line is used twice.
---
In front of a stock exchange, a line of letters runs over a long screen, one letter after another. Children play a game with it. They think of a word and pick letters from the line, in the order in which they come. They can let as many letters pass as they like. When the picked letters form the word, it is complete.

The places in the line have the numbers 1, 2, 3 and so on. For each word, find the earliest place where it can be complete.

## Input

The first line has the line of letters. The second line has `q`, the number of words. Each of the next `q` lines has one word. There are only small letters from `a` to `z`.

## Output

For each word, print the place of its last letter if you pick the letters so that it is complete as early as possible. If the word cannot be formed, print `0`. Each answer goes on its own line.

## Limits

- the line has from `1` to `200,000` letters
- `1 ≤ q ≤ 100,000`
- all words together have at most `200,000` letters
