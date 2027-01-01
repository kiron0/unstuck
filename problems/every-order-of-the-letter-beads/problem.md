---
title: Every order of the letter beads
level: easy
topic: backtracking
added: 2027-01-01T18:10:00+06:00
summary: Some beads have letters, and letters can repeat. List all different words that use every bead once.
time: 1
memory: 256
samples: 2
notes:
  - There are two beads with "a" and one with "b". The "b" can be at three places, so there are three words. It does not matter which "a" comes first.
  - Three different letters give 3 × 2 × 1 = 6 words.
hints:
  - Build a word from left to right. Which letters can be at the first place? What is left for the rest?
  - Two equal beads give the same words. So do not choose a bead, choose a letter. What do you have to remember to know which letters are left?
  - Keep the number of beads for each letter. At each place, try each letter with at least one bead left, in alphabetical order. After coming back, put the bead back.
quiz:
  options: [dynamic-programming, queues, strings]
  tell: >-
    All solutions have to be listed, and there are only a few items. So you build each one step by step and take the last step back to try the next one.
thinking:
  limits: >-
    There are at most 8 beads, so there are at most 40,320 words. All of them can be built and printed without any trick.
  slow: >-
    Treat all beads as different, build all orders, and throw away the words that you already have. With eight equal beads, this builds 40,320 words to keep only one.
  pattern: >-
    Decide one place after the other. If you choose between letters and not between beads, no word can come up twice.
  build: >-
    Count the beads for each letter, and sort the letters. A function gets the word so far. If all beads are used, it notes the word. Otherwise it goes through the letters. If one has a bead left, it takes this bead, calls itself with the longer word, and puts the bead back.
  corners: >-
    All letters can be equal, which gives one word. There can be a single bead. The words must come in alphabetical order, even if the beads are given in another order.
complexity:
  time: O(n × number of words)
  space: O(n × number of words)
  why: Each step that is tried leads to at least one word, and each word has n letters.
method:
  name: Choose, go on, take it back
  spot:
    - All solutions must be listed
    - A solution is built from small choices
    - There are few items
  steps:
    - Write down what is left to use.
    - Try each different choice for this place.
    - Go on with the rest.
    - Take the choice back before the next one.
  why: >-
    At each place, every letter with a bead left is tried exactly once. So two words that come from different branches differ at the place where the branches split, and no word is listed twice. On the other hand, every possible word chooses at each place a letter that is still there, so its branch exists and no word is missed. Since the letters are tried in alphabetical order at each place, all words with a smaller letter at the first different place come earlier. This is just what alphabetical order means.
ways:
  - name: All orders of the beads and a set
    time: O(n × n!)
    note: Needs no idea for equal letters, but builds many words again and again. Good for testing.
  - name: Choose by letter
    time: O(n × number of words)
    note: Each word is built only once, and already in the right order.
  - name: Next larger word
    time: O(n × number of words)
    note: Start with the sorted letters and change them to the next word again and again. This needs no recursion.
tips:
  - If equal items make trouble, count them and choose by kind.
  - Everything that you change before going deeper must be changed back after it.
  - Sort the choices once at the beginning. Then the result needs no sorting.
twists:
  - change: Only the number of words is asked, for up to 1,000 beads.
    then: Do not list them. Divide the product 1 × 2 × ... × n by the same product for each letter.
  - change: No two equal letters may stand next to each other.
    then: Skip a letter if it is equal to the last one of the word so far.
  - change: Words with fewer beads count too.
    then: Note the word at every step, not only when all beads are used.
practice:
  name: Creating Strings
  url: https://cses.fi/problemset/task/1622
bug:
  hints:
    - In the samples, the letters first appear in alphabetical order.
    - Try the beads "ba". Which word should come first, and which one does the broken code print first?
  broken: 'const kinds = [...counts.keys()]'
  fixed: 'const kinds = [...counts.keys()].sort()'
  why: The words come out in alphabetical order only if the letters are tried in this order. The broken line uses the order of the input.
---
You have some beads in a box, and each one has a letter on it. Some beads can have the same letter. You put all of them on a string, one after the other, and read the word from left to right.

Which different words can you get? List all of them in alphabetical order.

## Input

The first line has the letters of the beads, written as one word.

## Output

Print the number of different words on the first line. Then print the words in alphabetical order, each on a line of its own.

## Limits

- there are from `1` to `8` beads
- only the letters `a` to `z` are used
