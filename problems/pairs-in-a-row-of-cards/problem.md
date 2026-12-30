---
title: Pairs in a row of cards
level: hard
topic: two-pointers
added: 2026-12-30T16:30:00+06:00
summary: Picture cards lie in a long row. For many parts of the row, count the pairs of cards with the same picture.
time: 3
memory: 256
samples: 2
notes:
  - The whole row has three cards with picture 1, which make 3 pairs, and two cards with picture 2, which make 1 pair. The first four cards have one pair of each picture. The last two cards are different.
  - Four equal cards make 6 pairs. A single card makes none.
hints:
  - Suppose that you know the answer for the cards 10 to 20. How do you get the answer for the cards 10 to 21 with very little work?
  - Keep the count of each picture for the current part. A new card makes as many new pairs as there are equal cards already. So you can move both ends card by card. The only problem is how far they have to move.
  - You know all questions before you start, so you can choose their order. Put the starts into blocks of the row. Within one block, go through the questions by their ends. Then the right end moves only in one direction for each block, and the left end stays inside of the block.
quiz:
  options: [prefix-sums, stacks, matching]
  tell: >-
    All questions are known at the start, and moving one end of a part by one card is cheap. Two markers walk along the row and stop at each question.
thinking:
  limits: >-
    There are 100,000 cards and 100,000 questions. Counting each part on its own can need 10,000,000,000 steps.
  slow: >-
    For each question, count the pictures of its part from the start. Moving the markers from question to question in the given order is not better, because they may cross the whole row each time.
  pattern: >-
    Answers for parts cannot be joined easily, because equal cards can be in both parts. But one card more or less is easy. So the work is the number of moves, and the order of the questions decides it.
  build: >-
    Choose a block size near n divided by the square root of q. Sort the questions by the block of their start, and then by their end. In every second block, let the ends go backwards, so the right marker does not have to return. Then move the markers to each question. A card that comes in adds its count, and a card that leaves takes away the count that remains. Store each answer at the place of its question.
  corners: >-
    The answers must be printed in the order of the input, not in the sorted order. With 100,000 equal cards, there are 4,999,950,000 pairs, so 32 bits are not enough. First let the part grow and then let it shrink, so that it never has a negative length.
complexity:
  time: O(n √q)
  space: O(n + q)
  why: With blocks of size n / √q, the left marker moves at most one block for each question, and the right marker crosses the row once for each of the √q blocks. Both make about n × √q moves.
method:
  name: Questions in blocks (order of Mo)
  spot:
    - Many questions about parts of a row that never changes
    - All questions are known at the start
    - Adding or removing one item at an end is cheap
    - Results of two parts cannot be joined
  steps:
    - Write the updates for one item in and one item out.
    - Sort the questions by the block of the start, then by the end.
    - Move both ends from question to question.
    - Store each answer at its old place.
  why: >-
    The two updates always keep the counts and the number of pairs right, whatever the order is. So each answer is correct, and only the number of moves is left to check. For the left end, two questions in the same block are at most one block apart, so this makes at most q × s moves for the block size s. A change of the block adds at most n moves in total for the steps forward. For the right end, the questions of one block are sorted, so it crosses the row at most once for each block. This makes n × n / s moves. With s = n / √q, both parts are n × √q, which is about 32,000,000 for the largest limits.
ways:
  - name: Count each part alone
    time: O(n × q)
    note: Good for testing and for a few questions.
  - name: Tables for whole blocks
    time: O((n + q) √n)
    note: Prepare the answers between all blocks. It also works when the questions come one by one, but it needs more memory and care.
  - name: Order of Mo
    time: O(n √q)
    note: Short code, and it works for many kinds of questions.
tips:
  - Try different block sizes with a random test of the largest size. The best one is often two or three times as large as you would expect.
  - Use a plain list for the counts, not a map. The updates run millions of times.
  - Before you use this way, check whether an update in both directions is possible. For the largest value of a part, removing is hard.
twists:
  - change: Count the different pictures instead of the pairs.
    then: Change only the two updates. A count that goes from 0 to 1 adds one, and a count that goes back to 0 takes one away.
  - change: Cards are exchanged between the questions.
    then: Add the time as a third direction and use larger blocks.
  - change: Ask for the picture that appears most often.
    then: Removing is hard here. Keep the right end growing, and undo the moves of the left end after each question.
practice:
  name: Powerful Array
  url: https://codeforces.com/problemset/problem/86/D
bug:
  hints:
    - The answers themselves are right. Look at which question they belong to.
    - In the samples, the sorted order of the questions is the same as in the input.
  broken: answers.push(pairs)
  fixed: answers[question] = pairs
  why: The questions are worked on in the sorted order, so the broken line also stores the answers in this order. Each answer must go to the place of its question, so that the output follows the input.
---
For a big party game, `n` picture cards lie in one long row. Each picture has a number, and many cards can show the same picture.

Before the game, you check `q` parts of the row. For the part from card `a` to card `b`, you want to know how many pairs of cards in it show the same picture. A pair is any two different cards of the part. So three cards with the same picture make three pairs.

## Input

The first line has `n` and `q`. The second line has the picture numbers of the `n` cards in their order. Each of the next `q` lines has two numbers `a` and `b`, the first and the last card of a part. The cards are numbered from 1.

## Output

For each part, print one line with the number of pairs.

## Limits

- `1 ≤ n, q ≤ 100,000`
- each picture number is from `1` to `100,000`
- `1 ≤ a ≤ b ≤ n`
