---
title: The flavour that rules the beach
level: hard
topic: segment-trees
added: 2027-01-01T01:24:00+06:00
summary: Ice cream vans stand along a beach. Is there a flavour that more than half of a stretch sells?
time: 3
memory: 256
samples: 2
notes:
  - From van 1 to 5, three of five vans sell flavour 2. From 4 to 6, each van sells something different. From 6 to 6, there is only one van.
  - All three vans sell something different.
hints:
  - Imagine that you only have to answer for the whole beach. How can you find the only possible flavour with one walk and almost no memory?
  - Let vans with different flavours leave in pairs. If a flavour has more than half, it cannot lose. Can you combine the results of two neighbouring stretches?
  - Store in a segment tree for each stretch the flavour that is left, and how many of it. Combine the parts of a question to get one candidate. Then count this flavour in the stretch with a sorted list of its places.
quiz:
  options: [hashing, two-pointers, fenwick-trees]
  tell: >-
    Many questions about stretches, and the results of two neighbouring stretches can be combined into one. This is what a segment tree is for, even if the result is only a candidate.
thinking:
  limits: >-
    There are up to 100,000 vans and 100,000 questions, and a stretch can be the whole beach. Counting for each question takes 10,000,000,000 steps. With a tree, a question needs about 34 small steps, plus two searches in a list.
  slow: >-
    For each question, count all flavours of the stretch in a table, and look for one with more than half.
  pattern: >-
    More than half is a very strong rule. There is at most one such flavour, and it survives if different vans cancel each other in pairs. The result of cancelling is only one flavour and one number, so it is easy to store and to combine.
  build: >-
    Each leaf of the tree has its flavour with the number 1. To combine two results with the same flavour, add the numbers. With different flavours, keep the one with the larger number, and subtract the smaller number from it. For a question, combine the parts of the stretch. Then count the candidate with two binary searches in the sorted list of its places. Print it if the count is more than half of the stretch, and 0 otherwise.
  corners: >-
    The candidate can be wrong if no flavour has more than half, so the count at the end is necessary. Exactly half is not enough. A stretch with one van is always ruled by its flavour.
complexity:
  time: O((n + q) × log n)
  space: O(n)
  why: The tree has 2 × n places. Each question combines about 2 × log n parts and does two binary searches.
method:
  name: Combine candidates, then count
  spot:
    - Something appears in more than half of a stretch
    - Many questions about different stretches
    - It is easy to count one given value
  steps:
    - Store a candidate and a number for each stretch.
    - Combine two stretches by cancelling.
    - Get one candidate for the question.
    - Count it, and check that it is enough.
  why: >-
    In each result, the vans that are not counted any more were removed in pairs with different flavours. The rest of the vans all have the stored flavour. When you combine two results with different flavours, you remove more such pairs, so this stays true. Now suppose that a flavour has more than half of the vans in the stretch. Each pair has at most one van with this flavour, and at least one with another flavour. So all the others are used up before this flavour is, and at the end it must be the one that is left. If no flavour has more than half, any flavour can be left, but the count finds this out.
ways:
  - name: Count each stretch
    time: O(n × q)
    note: A table with one count for each flavour. Good for testing.
  - name: Random vans
    time: O((n + 20 × q) × log n)
    note: A random van of the stretch sells the ruling flavour with a chance of more than one half. After 20 tries, it is nearly certain that you found it.
  - name: Digit by digit
    time: O((n + q) × log n)
    note: Write the flavours in binary. If a flavour has more than half, each of its digits is also in the majority. Running totals for each digit give the candidate, and then it has to be counted.
  - name: Tree of candidates
    time: O((n + q) × log n)
    note: It also works if vans change their flavour, if the lists of places can change too.
tips:
  - A result that you can only trust after a check is still very useful, if the check is cheap.
  - To count a value in a stretch, keep a sorted list of its places. Two binary searches are enough.
  - Before you build a segment tree, ask if two results can be combined into one of the same form. If yes, the tree works.
twists:
  - change: You look for all flavours with more than a third of the stretch.
    then: There can be two of them. Keep two candidates with numbers, and cancel three different vans at a time.
  - change: You want the most common flavour, even if it has less than half.
    then: Cancelling does not work any more. Sort the questions in blocks, or store the answers between blocks.
  - change: The whole beach is one question, but the vans arrive one by one.
    then: Keep one candidate and one number, and update them for each new van.
practice:
  name: Online Majority Element In Subarray
  url: https://leetcode.com/problems/online-majority-element-in-subarray/
bug:
  hints:
    - In the samples, no candidate has exactly half of the vans.
    - Two vans sell different flavours. Does one of them rule this stretch?
  broken: 'return count * 2 >= to - from + 1 ? flavour : 0'
  fixed: 'return count * 2 > to - from + 1 ? flavour : 0'
  why: The rule says more than half. With exactly half, the other vans together are just as many, so nobody rules the stretch.
---
On a long beach, there are `n` ice cream vans in a row. Each van sells only one flavour, and the flavours have numbers.

Tourists walk along a part of the beach and look at the vans. A flavour rules this part if more than half of its vans sell it.

For each walk from van `a` to van `b`, find the flavour that rules this part, if there is one.

## Input

The first line has `n` and `q`. The second line has `n` numbers, the flavours of the vans in order. Each of the next `q` lines has two numbers `a` and `b`, the first and the last van of a walk.

## Output

For each walk, print the ruling flavour on its own line, or `0` if there is none.

## Limits

- `1 ≤ n, q ≤ 100,000`
- each flavour is from `1` to `100,000`
- `1 ≤ a ≤ b ≤ n`
