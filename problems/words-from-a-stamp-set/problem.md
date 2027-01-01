---
title: Words from a stamp set
level: medium
topic: backtracking
added: 2027-01-02T04:12:00+06:00
summary: You have a few letter stamps and may use each one once. How many different words can you print?
time: 1
memory: 256
samples: 2
notes:
  - There are 3 words with one letter, 6 words with two letters and 6 words with three letters.
  - The words are "n", "o", "no" and "on".
hints:
  - How many words would there be if all stamps had different letters? Why is this number too large if a letter is there twice?
  - Build a word from left to right. For the next place, does it matter which of two equal stamps you take?
  - Count how many stamps of each letter are left. For the next place, try each letter once, and not each stamp. Every beginning that you reach is also a word.
quiz:
  options: [hashing, number-theory, strings]
  tell: >-
    Each word is built letter by letter, and the stamps that are left decide what comes next. There are few stamps, so all words can be walked through.
thinking:
  limits: >-
    There are at most 9 stamps. Even if all letters are different, there are only 986,409 words. So you can walk through all of them.
  slow: >-
    Try all orders of the stamps, and put every word into a set. Equal stamps make each word many times.
  pattern: >-
    Walk through a tree of words. If each step chooses a letter and not a stamp, every word is reached exactly once, and no set is needed.
  build: >-
    Count the stamps of each letter. Write a function that returns how many words can be added to what is printed so far. It goes through the letters that are left. For each one, it takes a stamp away, adds 1 for the word that ends here, adds the result of its own call for longer words, and puts the stamp back.
  corners: >-
    A word does not have to use all stamps. The empty word does not count. If all stamps have the same letter, there is one word for each length. The counts must be the same again after each call.
complexity:
  time: O(w × k)
  space: O(n)
  why: Each of the w words is reached once, and there, up to k different letters are tried.
method:
  name: Choose the kind, not the item
  spot:
    - Some items are equal
    - Different results are counted, not different ways
    - The input is very short
  steps:
    - Count the items of each kind.
    - For the next place, try each kind once.
    - Take one away, go on, and put it back.
    - Count each place that you reach.
  why: >-
    Take any word that can be printed. Its first letter is one kind, and the function tries this kind exactly once. After that, the second letter is tried exactly once, and so on. So there is exactly one way through the calls that leads to this word. Two different words differ at some place for the first time, and there the ways go apart. And every way uses only stamps that are left, so each one belongs to a word that can really be printed. So the number of places reached is the number of words.
ways:
  - name: All orders with a set
    time: O(n! × n)
    note: Easy to write, but the set can get large, and equal stamps cost a lot of time.
  - name: Walk with one count for each letter
    time: O(w × k)
    note: No set is needed.
  - name: Count with formulas
    time: O(n² × k)
    note: Go through the letters one by one, and count how many ways there are to mix them into words of each length. This works for hundreds of stamps too.
tips:
  - If equal items would give equal results, choose between kinds and not between items.
  - A result that is unique by the way you build it does not need a set.
  - Take away and put back should stand on both sides of the call.
twists:
  - change: Print the words in the order of a dictionary.
    then: Go through the letters in this order. Then the walk finds the words in the right order.
  - change: No two equal letters may stand next to each other.
    then: Also pass on the last letter, and leave it out for the next place.
  - change: There are 500 stamps, and the number is wanted modulo a prime.
    then: Walking is hopeless. Keep a table for the number of words of each length, and add one letter after the other.
practice:
  name: Letter Tile Possibilities
  url: https://leetcode.com/problems/letter-tile-possibilities/
bug:
  hints:
    - In the samples, all stamps are different.
    - Take two stamps with the letter a. There are two words, "a" and "aa". What does the broken code count?
  broken: 'const left = [...stamps].map(() => 1)'
  fixed: 'const left = [...new Set(stamps)].map((letter) => stamps.split(letter).length - 1)'
  why: The broken line treats equal stamps as different ones, so it counts the same word more than once.
---
In a box, there are some stamps. Each stamp prints one letter.

You print a word on a sheet of paper. You can choose how many stamps you use, but at least one. Each stamp can be used at most once for a word. The word does not need to have a meaning.

Two words are different if you can see a difference on paper. So it does not matter which one of two equal stamps was used.

How many different words can you print?

## Input

The first line has the letters of all stamps, without spaces.

## Output

Print the number of different words.

## Limits

- there are from `1` to `9` stamps
- only the letters `a` to `z` are used
