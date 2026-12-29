---
title: The same spices
level: medium
topic: hashing
added: 2026-12-29T10:17:00+06:00
summary: Two cooks add spices to their pots, one after another. Do both pots hold the same kinds of spices at some moment?
time: 3
memory: 256
samples: 2
notes:
  - After 2 and 2 spoons, both pots hold the spices 5 and 3. After 3 and 2 spoons, only the first pot holds spice 8. After 3 and 3 spoons, both pots hold 3, 5 and 8.
  - The first pot holds the spices 1 and 2 after three spoons, and the second pot holds only spice 1. After one spoon each, the pots are the same.
hints:
  - Comparing two sets item by item is slow. Can you give each set a single number, so that equal sets always have equal numbers?
  - Give each kind of spice a random number. The number of a set is the sum of the numbers of its spices. How does this sum change with one more spoon?
  - Go through each list once and store the sum after each spoon. Add the number of a spice only when it is new in this pot. Then each question compares two stored numbers.
quiz:
  options: [binary-search, stacks, backtracking]
  tell: >-
    The same question about equal groups comes 200,000 times, and the order inside the groups does not matter.
thinking:
  limits: >-
    There are 200,000 questions, and each pot can hold 200,000 kinds. So each question must be answered at once, from something that you stored before.
  slow: >-
    Build both sets for each question and compare them. That is up to 400,000 steps for each of the 200,000 questions.
  pattern: >-
    You never need to know what is inside the pots, only if they are equal. So replace each set by a short mark. A sum of random numbers is a good mark, because it does not depend on the order, and it changes with one addition.
  build: >-
    Keep one map from the kinds of spices to random numbers, and use it for both cooks. Go through the list of a cook with a set of the kinds seen so far. If a kind is new, add its random number to the sum. Store the sum after each spoon. For a question, compare the two stored sums.
  corners: >-
    A cook can add the same spice many times, and the pot still holds only one kind more. Both cooks must share the same random numbers. The numbers must be random and large. With the spice numbers themselves, the sets 1, 4 and 2, 3 would look the same.
complexity:
  time: O(n + q)
  space: O(n)
  why: Each spoon is handled once with a map and a set, and each question compares two numbers.
method:
  name: A random mark for each set
  spot:
    - Many questions ask if two groups have the same members
    - The order of the members does not matter
    - The groups change by one member at a time
  steps:
    - Give each possible member a large random number.
    - Describe a set by the sum of the numbers of its members.
    - Update the sum when a member comes or goes.
    - Compare the sums in place of the sets.
  why: >-
    Equal sets have the same members, so their sums are always equal. If two sets are different, there is a spice that is only in one of them. Whatever all other random numbers are, only one single value of this spice would make both sums equal. With numbers below 2³⁵, this happens with a chance of about 1 in 34 billion for each question. Nobody can prepare a bad test, because the numbers are chosen only when the program runs.
ways:
  - name: Build and compare both sets
    time: O(n × q)
    note: Always right, and good for checking.
  - name: Sums of random numbers
    time: O(n + q)
    note: Short, and works for all kinds of groups. The chance of a mistake is tiny.
  - name: Rename the spices by their first place in one list
    time: O(n + q)
    note: The first pot then holds the names from 1 to d. The second pot is equal if it has d kinds, and its largest name is d. Never wrong, but it only works when all groups are beginnings of two lists.
tips:
  - In C++, take random 64 bit numbers and let the sum overflow. In TypeScript, choose them so small that all sums stay exact.
  - Do not use a fixed formula such as the square of the spice number. Others can find two sets with the same sum.
  - Instead of the sum, you can also combine the numbers with XOR. Then the same step adds and removes a member.
twists:
  - change: The number of spoons of each spice must be the same as well.
    then: Add the random number for each spoon, also when the spice is not new. XOR does not work here, because two equal spoons cancel out.
  - change: Spices can also be taken out of a pot.
    then: Subtract the random number when the last spoon of this spice leaves.
  - change: Does a stretch in the middle of one list hold each number from 1 to its length once?
    then: Compare the difference of two stored sums with the sum of the random numbers from 1 to this length.
practice:
  name: Prefix Equality
  url: https://atcoder.jp/contests/abc250/tasks/abc250_e
bug:
  hints:
    - In the samples, a repeated spoon never changes the answer to a question.
    - A cook adds the same spice twice. Does the pot hold a new kind then?
  broken: 'sum += marks.get(spice)!'
  fixed: 'if (!used.has(spice)) sum += marks.get(spice)!'
  why: The broken line adds the number of a spice with each spoon. A pot with two spoons of one spice then looks different from a pot with one spoon of it.
---
Two cooks prepare the same soup. Each of them adds `n` spoons of spices to a pot, one spoon after another. You know the kind of spice on each spoon.

You get `q` questions. Each one has two numbers `x` and `y`. Look at the first pot after `x` spoons and at the second pot after `y` spoons. Do both pots hold the same kinds of spices? The amount of each spice does not matter.

## Input

The first line has `n` and `q`. The second line has the `n` spices of the first cook, in order. The third line has the `n` spices of the second cook. Each of the next `q` lines has `x` and `y`.

## Output

For each question, print `Yes` if both pots hold the same kinds, or `No` if not. Print each answer on its own line.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ q ≤ 200,000`
- `1 ≤ x, y ≤ n`
- each spice is a number from `1` to `1,000,000,000`
