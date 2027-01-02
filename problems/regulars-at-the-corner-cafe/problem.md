---
title: Regulars at the corner cafe
level: hard
topic: fenwick-trees
added: 2027-01-02T12:16:00+06:00
summary: Count pairs of visits where the earlier guest has come more often than the later one still will.
time: 2
memory: 256
samples: 2
notes:
  - The second visit of guest 7 is a second one. After it comes the only visit of guest 4. Since 2 is more than 1, this is a good pair, and it is the only one.
  - Everybody comes only once, and 1 is not more than 1.
hints:
  - Write two numbers below each visit. One is how often this guest has come until now, and the other one is how often the guest will come from now on. How do you get both of them for all visits?
  - Now the names are not important any more. For each visit i, you need the number of later visits j whose second number is smaller than the first number of i. Which kind of question is this?
  - Go through the visits from the last one to the first one, and keep a count for each possible second number. What do you have to ask, and what do you have to change?
quiz:
  options: [hashing, two-pointers, prefix-sums]
  tell: >-
    While you walk through the row, you need how many stored numbers are smaller than a given one, and new numbers come in between.
thinking:
  limits: >-
    There are up to 200,000 visits, so there are about 20,000,000,000 pairs. The names can be huge, but the counts are at most 200,000.
  slow: >-
    Compute both numbers for each visit, and then compare all pairs.
  pattern: >-
    After you have both numbers, this is a question about order, a place that comes later and a value that is smaller.
  build: >-
    Walk through the visits from the first one to the last one with a map of counts. This gives the first number of each visit, and at the end the total for each guest. The second number is the total minus the first number plus 1, because the visit itself counts in both. Now walk from the last visit to the first one. Ask the Fenwick tree how many stored numbers are smaller than the first number of this visit, and add this to the answer. After that, store the second number of this visit.
  corners: >-
    The visit itself counts in both numbers. Ask before you store, because a visit is not paired with itself. Equal numbers do not count. Two visits of the same guest can also be a pair. The answer can be larger than 2,147,483,647.
complexity:
  time: O(n × log(n))
  space: O(n)
  why: Each visit needs one question and one change in the tree.
method:
  name: Two counts, then later and smaller
  spot:
    - Pairs with an order of places
    - A count from the left is compared with one from the right
    - Counts are never larger than n
  steps:
    - Count from the left with a map.
    - Get the counts from the right by subtraction.
    - Walk from the back with a Fenwick tree.
    - Ask first, and store after that.
  why: >-
    Both numbers of a visit depend only on the whole list, and not on the other visit in the pair. So they can be computed once. When the second walk reaches visit i, exactly the visits after i are stored in the tree, each with its second number. The sum over all values below the first number of i is the number of good partners for i. Each good pair has exactly one earlier visit, so it is counted once, when the walk reaches this visit. The Fenwick tree gives each such sum from about 18 stored parts, and each new number changes about 18 parts.
ways:
  - name: Compare all pairs
    time: O(n²)
    note: Two loops after the counting. Good for testing.
  - name: Fenwick tree from the back
    time: O(n × log(n))
    note: Short, and the counts can be used as places in the tree directly.
  - name: Sort by halves
    time: O(n × log(n))
    note: While two sorted halves are joined, count for each number on the left how many on the right are smaller.
tips:
  - Replace names by numbers that say what matters about them. Often these are counts.
  - For pairs with a later place and a smaller value, walk from the back and keep the values in a Fenwick tree.
  - The number of pairs can be about n × n / 2, so take care of its size.
twists:
  - change: The later guest may also have the same number.
    then: Ask for all stored numbers up to the first number, and not only below it.
  - change: The two visits must be from different guests.
    then: Subtract the pairs of visits of the same guest. For a guest with v visits, they depend only on v.
  - change: New visits are added at the end, and you want the answer each time.
    then: This is much harder, because each new visit changes the second number of all earlier visits of this guest.
practice:
  name: Pashmak and Parmida's problem
  url: https://codeforces.com/problemset/problem/459/D
bug:
  hints:
    - In the samples, nobody comes more than twice.
    - Try one guest who comes four times. What are the two numbers of each visit?
  broken: 'add(untilNow[i])'
  fixed: 'add(visits.get(guests[i])! - untilNow[i] + 1)'
  why: For the later visit, it matters how often this guest will still come. The broken line stores how often the guest has come already.
---
A small cafe writes down each visit. Each guest has a number, and the list has the numbers of the guests in the order of their visits.

Take two visits, an earlier one and a later one. They are a good pair if this is true:

- Count how often the guest of the earlier visit has been there until then, with this visit.
- Count how often the guest of the later visit will be there from then on, with this visit.
- The first number is larger than the second one.

How many good pairs are in the list?

## Input

The first line has `n`. The second line has `n` numbers, the guests of the visits in their order.

## Output

Print the number of good pairs.

## Limits

- `1 ≤ n ≤ 200,000`
- the numbers of the guests are from `1` to `1,000,000,000`
