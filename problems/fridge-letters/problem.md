---
title: Fridge letters
level: medium
topic: number-theory
added: 2026-12-29T20:17:00+06:00
summary: All orders of some letters stand in an alphabetical list. Find the place of a word, and the word at place k.
time: 1
memory: 256
samples: 2
notes:
  - The list is abc, acb, bac, bca, cab, cba. So bca is at place 4, and cab is at place 5.
  - The two letters e look the same, so the list has only eel, ele and lee.
hints:
  - Some words in the list are before yours. They begin with a smaller letter, or they have the same first letter and are smaller later on. How many begin with a smaller letter?
  - If all letters are different, each first letter is followed by the same number of orders. If a letter appears twice, swapping both changes nothing. By what must you divide?
  - Suppose the letters in your hand have T orders. If a letter appears c times among the r letters, exactly T × c / r of these orders begin with it. This one number is enough for both questions.
quiz:
  options: [graphs, queues, union-find]
  tell: >-
    You need a place in a sorted list that is far too long to write down. The size of each part of the list can be computed.
thinking:
  limits: >-
    20 different letters have 2,432,902,008,176,640,000 orders. You cannot list them, and the number does not even fit into a normal number in JavaScript.
  slow: >-
    Make all orders, remove equal ones, sort them, and look up both places. This works up to about 9 letters.
  pattern: >-
    A sorted list falls into blocks, one for each first letter. If you know the size of each block, you can jump over it. Inside a block, the same happens with the next letter.
  build: >-
    Count the letters and compute the number of all orders. For the place of your word, go through its letters. For each smaller letter that is still in your hand, add the size of its block. Then take the real letter out, and go on with the size of its block. For the word at place k, go through the letters in order. While k is larger than the block, subtract the block and try the next letter.
  corners: >-
    Places are counted from 1. Multiply before you divide, because T / r alone is often not a whole number. Use BigInt in JavaScript and 64 bits in C++. Add the block of each different smaller letter only once, no matter how often you have it.
complexity:
  time: O(n × a)
  space: O(a)
  why: Here a is the size of the alphabet. For each place of the word, you look at each letter once.
method:
  name: Count blocks instead of listing
  spot:
    - The place of something in a sorted list of all possibilities
    - The k-th possibility is wanted, and k is huge
    - The number of ways to finish a beginning is easy to compute
  steps:
    - Find a formula for the number of ways to finish a beginning.
    - For a place, add up the blocks that are skipped.
    - For a given k, skip blocks as long as k is larger.
    - Go into the right block, and repeat with one item less.
  why: >-
    All words with the same beginning stand next to each other in the list, and the blocks are sorted by the next letter. So everything before your word is in blocks that are skipped completely, one set of blocks for each letter of the word. For the size of a block, think of all T orders. In each of the r places, a certain letter stands equally often. With c copies in r places, it stands first in T × c / r of all orders. Both questions use the same blocks, once forwards and once backwards.
ways:
  - name: List all orders
    time: O(n! × n)
    note: For checking, up to about 9 letters.
  - name: Next order again and again
    time: O(k × n)
    note: Fine for small k. Many languages have such a function.
  - name: Count blocks
    time: O(n × a)
    note: Works for all k.
tips:
  - Test both parts against each other. The word at the place of your word must be your word.
  - A block never becomes larger than 20!, and T × c is not larger than that either. So signed 64 bits are enough in C++.
  - Words such as aabb show most mistakes with equal letters.
twists:
  - change: The letters are all different, and there are 200,000 of them.
    then: Count the smaller letters in your hand with a Fenwick tree, and work modulo a prime.
  - change: Two equal letters must not stand next to each other.
    then: The size of a block has no simple formula. Compute it with a table over the counts that are left.
  - change: What is the next word in the list?
    then: Find the last place where a letter is followed by a larger one. Swap in the next larger letter from the right, and sort the rest.
practice:
  name: Permutation Order
  url: https://cses.fi/problemset/task/3397
bug:
  hints:
    - In the samples, the number of orders can always be divided by the number of letters.
    - The letters a, a, b and b have 6 orders. How large is one quarter of them, and what happens to the rest?
  broken: 'const block = (orders / BigInt(left)) * BigInt(count[letter])'
  fixed: 'const block = (orders * BigInt(count[letter])) / BigInt(left)'
  why: The broken line divides first, and whole numbers lose the remainder. With 6 orders and 4 letters, a block of 3 becomes a block of 2.
---
There are some letters on a fridge. You make all different words that use each of them exactly once, no matter if they mean anything. Two equal letters look the same, so swapping them does not make a new word.

Write all these words into a list in alphabetical order, and count the places from 1.

You see one of these words on the fridge now. At which place is it? And which word is at place `k`?

## Input

The first line has the word on the fridge. The second line has `k`.

## Output

Print the place of the word. On the second line, print the word at place `k`.

## Limits

- the word has from `1` to `20` letters from `a` to `z`
- `k` is at least `1` and not larger than the number of words in the list
