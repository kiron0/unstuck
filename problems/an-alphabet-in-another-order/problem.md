---
title: An alphabet in another order
level: medium
topic: graphs
added: 2026-12-30T12:20:00+06:00
summary: An old catalogue is sorted, but not by our alphabet. Find the order of the letters that its writers used.
time: 1
memory: 256
samples: 2
notes:
  - From cad and cb, you learn that a comes before b. From cb and ab, you learn that c comes before a. Nothing is known about d, and it goes to the end, because c, a and b come first in our alphabet at each step where you can choose.
  - The first two words say that a comes before b, and the last two say the opposite.
hints:
  - Take two words that stand one after another. Which single fact about two letters can you learn from them?
  - Only the first place where the words differ tells you something. After that, the letters are free. So from each pair of neighbours, you get at most one fact of the form "this letter comes before that one".
  - Draw an arrow for each fact. Again and again, take a letter that no remaining letter must come before. If there are several, take the one that is first in our alphabet. If there is none, the facts contradict each other.
quiz:
  options: [heaps, segment-trees, number-theory]
  tell: >-
    You have facts about which thing comes before which other thing, and you want one order that respects all of them. That is a graph with arrows.
thinking:
  limits: >-
    There are up to 100,000 words, but only 26 letters. So the facts can be read in one walk through the words, and the rest is tiny.
  slow: >-
    Try all orders of the letters and check for each one whether the catalogue is sorted. With 26 letters, that is impossible.
  pattern: >-
    The words are only a way to hide simple facts about pairs of letters. When you have them, it is the usual question of putting things in order.
  build: >-
    Compare each word with the next one and walk to the first place where they differ. Note that the letter of the first word comes before the letter of the second one. Then build the order letter by letter. Look through the remaining letters from a to z, and take the first one that has no remaining letter in front of it. Repeat this until all letters are used.
  corners: >-
    If the second word ends before they differ, and the first one is longer, the list cannot be sorted, whatever the alphabet is. The same word can appear twice, and that is fine. Letters without any fact must be in the answer too. If all remaining letters wait for each other, the facts form a circle.
complexity:
  time: O(L)
  space: O(1)
  why: L is the number of letters in all words, and each one is looked at only a few times. The graph has at most 26 letters and 650 arrows.
method:
  name: From examples to an order
  spot:
    - A sorted list is given, but its rule is unknown
    - Single facts say what comes first
    - One order must fit all of them
  steps:
    - Get the facts from neighbours in the list.
    - Draw them as arrows between things.
    - Take things that wait for nothing.
    - If nothing is left to take, there is a contradiction.
  why: >-
    It is enough to look at neighbours, because a list is sorted exactly if each word is not larger than the next one. For two words, only the first difference decides, so each pair gives exactly one fact or none. An order fits all facts exactly if no arrow points backwards. When you take a letter that waits for no remaining letter, no arrow can point backwards to it. If there is no such letter, you can walk backwards along arrows for ever, so there is a circle and no order fits. Taking the smallest free letter at each step gives the first of all possible orders.
ways:
  - name: Try all orders
    time: O(k! × L)
    note: Only good for up to about 8 different letters.
  - name: Take free letters again and again
    time: O(L)
    note: Finds the first possible order in our alphabet as well.
  - name: Walk in depth and write letters down on the way back
    time: O(L)
    note: Also finds an order and sees circles, but it is harder to get the first one of all.
tips:
  - Keep the letters that must come before a letter in a set. The same fact often appears many times, and a counter would then be wrong.
  - Do not compare words that are far apart in the list. They give no new facts, because all of them follow from the neighbours.
  - Test your code with a single word and with a word that is a beginning of the one before it.
twists:
  - change: You must say whether the order is unique.
    then: Check at each step whether exactly one letter is free.
  - change: Some words are in the wrong place, and you want to know the first one.
    then: Add the facts one after another and look for a way back each time. With 26 letters, that is cheap.
  - change: You get single facts with a price for ignoring each of them.
    then: Finding the cheapest set to ignore is hard in general. With few letters, use a table over sets of letters.
practice:
  name: Alien Dictionary
  url: https://leetcode.com/problems/alien-dictionary/
bug:
  hints:
    - In the samples, no word appears twice.
    - What does the code do when it compares ab with ab?
  broken: 'if (at === next.length) return "wrong"'
  fixed: 'if (at === next.length && at < word.length) return "wrong"'
  why: The broken line says that the list is wrong whenever the second word ends without a difference. But if both words are equal, everything is fine.
---
In an old library, you find a catalogue with `n` words. It uses the same small letters as we do, but it is sorted in a strange way. You think that the people who wrote it had the letters of their alphabet in another order.

Apart from that, they sorted as we do. The first place where two words differ decides. If one word is the beginning of another one, the shorter word comes first.

In which order did they have their letters?

## Input

The first line has `n`. Each of the next `n` lines has one word of the catalogue, from the first to the last.

## Output

Print all letters that appear in the catalogue, in an order that fits. If several orders fit, print the one that comes first when you sort them by our own alphabet. If no order fits, print `wrong`.

## Limits

- `1 ≤ n ≤ 100,000`
- all words together have at most `500,000` letters
