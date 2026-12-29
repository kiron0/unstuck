---
title: Lost spaces
level: medium
topic: tries
added: 2026-12-29T05:16:00+06:00
summary: An old printer has lost all spaces of a text. Find the shortest way to read it, and how many such ways there are.
time: 2
memory: 256
samples: 2
notes:
  - You can read "sunflower pot" and "sun flowerpot". The third way, "sun flower pot", needs three words.
  - The letter "s" at the end does not fit any word.
hints:
  - Look at the first word only. After you choose it, what is left is a shorter text, and the same question.
  - The rest of the text is always one of its ends. So solve the question once for each place where the text could continue, from the last place to the first.
  - From one place, you have to find all words that start there. Put all words into a trie, and walk down with the letters of the text. Each node that ends a word is a possible first word.
quiz:
  options: [greedy, two-pointers, heaps]
  tell: >-
    Many words are compared with the text from the same place. Words with the same beginning can share these steps, and a tree of letters stores them exactly in this way.
thinking:
  limits: >-
    The text has 5,000 letters, so there are 5,000 places to start. From each one you can afford a walk over the rest of the text, about 12 million steps in total. But you cannot try up to 50,000 words at each place.
  slow: >-
    Try every word at every place. Each one is compared letter by letter, although many begin in the same way and fail at the same letter.
  pattern: >-
    What you do with the end of the text does not depend on how you read the beginning. So each place needs only two numbers, the fewest words from there to the end, and the number of ways to reach it. The trie finds all words from a place in a single walk.
  build: >-
    Put all words into the trie and mark the nodes where a word ends. At the end of the text, zero words are needed, and there is one way. Then go from the last letter to the first. Walk down the trie, and at each marked node compare the fewest words after it with the best so far. If it is better, take its ways. If it is equal, add them.
  corners: >-
    Some places cannot be finished at all, so skip them, or give them a huge number of words. The number of ways grows fast, so take the remainder after each addition. The remainder can be zero even when there are ways. So decide with the number of words whether the text can be read.
complexity:
  time: O(t² + d)
  space: O(t + d)
  why: The text has `t` letters, and all words together have `d`. Building the trie touches each letter once, and each walk is at most as long as the text.
method:
  name: Walk a trie from each place
  spot:
    - A text is cut into pieces from a given list
    - Many words are tried from the same place
    - The rest of the text is a smaller question of the same kind
  steps:
    - Put all words into a trie, and mark the ends.
    - Give the end of the text its answer.
    - Go backwards through the text, and walk down the trie from each place.
    - At each marked node, combine one word with the answer behind it.
    - Stop when there is no matching letter.
  why: >-
    Every way to read the text from a place starts with exactly one first word, and the walk finds all of these. Different first words give different ways, so nothing is counted twice. A shortest way must also continue in a shortest way, or it could be improved. So only the two numbers behind the first word matter, and they are known, because you go backwards.
ways:
  - name: Try all first words again and again
    time: exponential
    note: The same ends of the text are solved many times.
  - name: Every word at every place
    time: O(t × d)
    note: Good for short lists.
  - name: A set with all words, and every piece of the text
    time: O(t³)
    note: Each piece has to be cut out and hashed. With a limit on the word length, this is often fast enough.
  - name: A trie, walked from each place
    time: O(t² + d)
    note: Stops at the first letter that fits no word.
tips:
  - Store the trie in one flat array with 26 places for each node. That is much faster than objects.
  - Best value and number of ways belong together. A better value replaces the count, an equal one adds to it.
  - Never use a count with a remainder to decide whether something exists.
twists:
  - change: Print one of the shortest readings
    then: Store the end of the first word for each place, and follow these from the start.
  - change: How many readings are there in total?
    then: Leave out the comparison and add everything. This is the classic version.
  - change: The text has a million letters, and the words are short
    then: The walk never gets longer than the longest word, so the same program is fast. For long words, use the Aho-Corasick automaton.
practice:
  name: Word Combinations
  url: https://cses.fi/problemset/task/1731
bug:
  hints:
    - In the first sample, there is only one way to go on after each first word.
    - A better first word was found. How many ways are there to read what comes after it?
  broken: 'if (fewest[to] + 1 < fewest[from]) [fewest[from], ways[from]] = [fewest[to] + 1, 1]'
  fixed: 'if (fewest[to] + 1 < fewest[from]) [fewest[from], ways[from]] = [fewest[to] + 1, ways[to]]'
  why: The broken line counts a single way after a better first word. But the rest of the text can have several shortest readings, and all of them count.
---
An old printer has printed a text without any spaces. You have a list with all words that the writer knows. Now you want to put the spaces back, so that every piece is a word from the list. Each word can be used as often as you like.

There can be many ways to do this. You trust the ones with the fewest words. Find this smallest number of words, and in how many ways the text can be read with so few words.

## Input

The first line has the text. The second line has `n`. Each of the next `n` lines has one word of the list. The text and all words only have small letters from `a` to `z`.

## Output

Print the smallest number of words and the number of ways to read the text with so few words. Print the number of ways modulo `1,000,000,007`. If the text cannot be read at all, print `-1`.

## Limits

- The text has between `1` and `5,000` letters
- `1 ≤ n ≤ 50,000`
- All words are different, and together they have at most `500,000` letters
