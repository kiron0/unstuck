---
title: One letter a day
level: medium
topic: graphs
added: 2026-12-30T03:20:00+06:00
summary: A painter changes one letter of a sign each day. How many days does it take to turn one word into another?
time: 2
memory: 256
samples: 2
notes:
  - The sign shows cold, cord, card, ward and warm. These are four changes.
  - From lamp, you only get to limp. From there, no other word in the list is one letter away.
hints:
  - Think of all words that the sign can show tomorrow. And the day after tomorrow? What do you know about a word that you find for the first time?
  - This is a search in waves. The words are points, and two words are connected if they differ in one letter. How can you find the neighbours of a word without comparing it with the whole list?
  - Replace one letter by a question mark. Then cold and cord both turn into co?d. Put all words with the same pattern into one box, and look only into the boxes of your word.
quiz:
  options: [heaps, dynamic-programming, geometry]
  tell: >-
    You want the fewest steps from one state to another, and each step costs the same. The connections are not given, but you can find them.
thinking:
  limits: >-
    There are up to 20,000 words with up to 8 letters. To compare all pairs takes 200 million comparisons, each with several letters.
  slow: >-
    For each word that you reach, go through the whole list, and compare letter by letter.
  pattern: >-
    The fewest equal steps are found by a search in waves. The real work is to find the neighbours quickly, and a map from patterns to words does this.
  build: >-
    For each word in the list, make all patterns with one letter replaced by a question mark, and put the word into the box of each pattern. Then start with the first word on day 0. Take the oldest word from the queue, open its boxes, and give each new word the next day. Stop when the queue is empty, and look up the day of the goal.
  corners: >-
    The first word does not have to be in the list, but the goal does. If it is missing, it is never found. Each word gets its day only once, when it enters the queue. The answer counts changes, not words.
complexity:
  time: O(n × L²)
  space: O(n × L²)
  why: Here L is the length of a word. Each word has L patterns, and each one has L letters. In each box, there are at most 26 words, because only one letter is open.
method:
  name: Search in waves with boxes
  spot:
    - The fewest steps from one state to another
    - A step changes only a small part of the state
    - The connections are not written down
  steps:
    - Describe what stays the same in one step.
    - Put all states with the same description into a box.
    - Search in waves, and find neighbours through the boxes.
    - Mark a state when it enters the queue.
  why: >-
    Two words of the same length differ in exactly one letter if they share a pattern and are not equal. So the boxes give all neighbours and nothing else. The queue hands out the words in the order of their days. All words of day d enter it before any word of day d + 1, because these come from words of day d. So when a word is found for the first time, there is no faster way to it.
ways:
  - name: Compare with the whole list
    time: O(n² × L)
    note: Fine for up to about 3,000 words.
  - name: Try all 26 letters
    time: O(26 × n × L²)
    note: Change each letter to each other one, and look the result up in a set. No boxes are needed.
  - name: Boxes for patterns
    time: O(n × L²)
    note: Works for any alphabet, even for a very large one.
  - name: Search from both ends
    time: O(n × L²)
    note: Always continue with the smaller side. In practice, you see far fewer words.
tips:
  - A search in depth also finds a way, but not the shortest one. For the fewest steps, use a queue.
  - Delete a box after you have opened it. All its words are found, so it is never needed again.
  - Many puzzles are the same task with other states, like number locks or sliding tiles.
twists:
  - change: Print all words of one shortest way.
    then: Save for each word from which word you came, and go back from the goal.
  - change: A letter can also be added or removed.
    then: Add boxes for these steps. A word with one letter removed is the box for both.
  - change: Each letter has its own price.
    then: The steps are not equal any more. Use a heap in place of the queue.
practice:
  name: Word Ladder
  url: https://leetcode.com/problems/word-ladder/
bug:
  hints:
    - In the samples, there is only one way to go on from each word.
    - There is a short way and a long way to the same word. Which one does your search try first?
  broken: 'const word = open.pop()!'
  fixed: 'const word = open.shift()!'
  why: The broken line takes the newest word in place of the oldest one. Then the search runs deep along one way, and may reach a word by a detour first.
---
Above the door of a café, there is a sign with a word on it. The owner wants another word there, with the same number of letters. But the painter is slow and can only replace one letter each day.

The sign must make sense every evening. So after each day, the word on it must be in a list of allowed words. Only the word that is there now does not have to be in this list.

What is the smallest number of days until the sign shows the new word?

## Input

The first line has the word that is there now and the new word. The second line has `n`. Each of the next `n` lines has one allowed word.

## Output

Print the smallest number of days, or `-1` if it is not possible.

## Limits

- `1 ≤ n ≤ 20,000`
- all words have the same length, from `1` to `8` letters from `a` to `z`
- the two words in the first line are different, and no word is in the list twice
