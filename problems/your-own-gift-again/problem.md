---
title: Your own gift again
level: medium
topic: number-theory
added: 2026-12-31T17:24:00+06:00
summary: Everyone puts a gift into a sack and takes one out. In how many ways do exactly k people get their own gift back?
time: 3
memory: 256
samples: 2
notes:
  - For four people, there are 24 ways in total. In 9 of them, nobody gets their own gift, in 8 exactly one person does, and in 6 exactly two do. The last one is the way in which everybody does.
  - If four of five people have their own gift, the last one has too, so exactly 4 is not possible. For three people and nobody with their own gift, the gifts can only go around in a circle, in one of two directions.
hints:
  - First choose the people who get their own gift. What must be true for all the others?
  - So you need the number of ways in which nobody out of m people gets their own gift. Call it away(m). Person 1 gets the gift of some other person p. What are the two cases for the gift that p gets?
  - Either p gets the gift of person 1, and then m - 2 people are left. Or p gets another one, and this is the same as the task for m - 1 people. So away(m) is (m - 1) × (away(m - 1) + away(m - 2)). Prepare this table and the factorials once.
quiz:
  options: [dynamic-programming, backtracking, fast-powers]
  tell: >-
    The order of people does not matter, only how many there are. A choice of k people times a table with a short rule answers every question, and all of it is done with remainders.
thinking:
  limits: >-
    There are up to 100,000 questions with up to 1,000,000 people each. So each question needs a constant number of steps, and everything else has to be prepared in tables of 1,000,000 places.
  slow: >-
    Try all orders of the gifts and count the ones with exactly k gifts in their own place. This works for up to about 9 people.
  pattern: >-
    Exactly k is hard to count directly, but it splits into two parts that have nothing to do with each other. First choose the k lucky people, and then mix the gifts of the rest so that nobody else is lucky. The second part depends only on the number of people that are left.
  build: >-
    Prepare the factorials, their inverses and the table away with away(0) = 1, away(1) = 0 and away(2) = 1. For each question, multiply the number of ways to choose k out of n with away(n - k). Take the remainder after each multiplication.
  corners: >-
    If k is n, nobody is left, and there is exactly one way to give no gifts to nobody. So away(0) is 1. If k is n - 1, the answer is 0. Products of two remainders have up to 18 digits, so in TypeScript they need a small trick.
complexity:
  time: O(m + q)
  space: O(m)
  why: The tables up to the largest number of people m take a few steps for each place. After that, each question takes three multiplications.
method:
  name: Choose the fixed ones, mix the rest
  spot:
    - Items are put in order, and some stay in place
    - Exactly k of them is asked for
    - Many questions with large numbers
  steps:
    - Choose which k items stay in place.
    - Count the ways in which no other item does.
    - Find a rule for this second number.
    - Prepare tables and answer each question at once.
  why: >-
    Each way with exactly k lucky people has one certain group of k lucky ones. For each such group, the other n - k people exchange only their own gifts, and none of them is lucky. So the answer is the product of the two numbers. Now to the rule for m people. Person 1 gets the gift of p, and there are m - 1 choices for p. If p gets the gift of person 1, these two are done, and the other m - 2 people do the same task among themselves. If not, say that the gift of person 1 now belongs to p, who must not get it. Then m - 1 people with one forbidden gift each are left, which is the same task again. Both cases exclude each other, so you add them.
ways:
  - name: Try all orders
    time: O(n!)
    note: Good for checking the rule with small numbers.
  - name: All orders minus those with a lucky person
    time: O(n) for each question
    note: Add and subtract the ways in which certain groups are lucky, n! × (1 - 1/1! + 1/2! - 1/3! and so on). Without a table, this is too slow for many questions.
  - name: Rule with a table
    time: O(m + q)
    note: One short rule for the hard part and a choice of k people.
tips:
  - When exactly k things have a property, first choose which ones. Then nobody else may have it, and this is often a known number.
  - Set the value for 0 on purpose. An empty group can be arranged in exactly one way, and formulas only work if this is 1.
  - To check a formula for all k, add up the results. Here they must give n! in total.
twists:
  - change: You want to know how likely it is that nobody gets their own gift.
    then: Divide away(n) by n!. From about 10 people on, it is nearly always 0.3679, which is 1 divided by the number e.
  - change: The people come in pairs, and nobody may get the gift of their partner either.
    then: Count with forbidden groups. Add and subtract the ways in which certain people break the rule.
  - change: The gifts must go around in one single circle.
    then: There are (n - 1)! ways. Start at person 1 and choose the next one again and again.
practice:
  name: Christmas Party
  url: https://cses.fi/problemset/task/1717
bug:
  hints:
    - In the samples, there is always somebody who does not get their own gift.
    - There are three people, and all three get their own gift. How many ways are there? And which place of the table is used?
  broken: 'const away = [0, 0, 1]'
  fixed: 'const away = [1, 0, 1]'
  why: If all people get their own gift, nobody is left, and away(0) is used. There is exactly one way for this, not none.
---
At a New Year party, everybody puts one gift into a big sack. Then everybody takes one gift out, until the sack is empty.

Some people may take out their own gift again. That is a bit sad, but it happens.

You wonder how often it happens. For a party with `n` people, in how many ways can the gifts be given out so that exactly `k` people get their own gift back?

All people and all gifts are different. There are `q` such questions.

## Input

The first line has `q`. Each of the next `q` lines has `n` and `k`.

## Output

For each question, print the number of ways on its own line. It can be huge, so print its remainder when you divide it by `1,000,000,007`.

## Limits

- `1 ≤ q ≤ 100,000`
- `1 ≤ n ≤ 1,000,000`
- `0 ≤ k ≤ n`
