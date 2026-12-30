---
title: Tanks that are warm enough
level: medium
topic: fenwick-trees
added: 2026-12-30T20:30:00+06:00
summary: The temperatures of many fish tanks change all day. In between, somebody asks how many tanks are in a certain range.
time: 2
memory: 256
samples: 2
notes:
  - At first, the tanks 1 and 3 are between 20 and 25. Then tank 2 changes from 30 to 22, so there are three. Between 26 and 40, there is no tank any more.
  - Both tanks have the same temperature, and both are counted.
hints:
  - If the temperatures only went from 1 to 100, how would you store the tanks so that a change is easy? And how would you answer a question?
  - Count for each temperature how many tanks have it. A question is then the sum over a stretch of temperatures. A change lowers one count and raises another one.
  - The temperatures are huge numbers, but only few of them ever appear. Read everything first, sort all temperatures that appear and use their places in this order.
quiz:
  options: [heaps, two-pointers, union-find]
  tell: >-
    Counts change one at a time, and you need sums over stretches in between. A tree of partial sums does both in a few steps.
thinking:
  limits: >-
    There are up to 100,000 tanks and 100,000 changes and questions. Looking at all tanks for each question makes 10,000,000,000 steps. A list for a billion temperatures is too large, but at most 200,000 of them appear.
  slow: >-
    Keep the temperatures in a list. A change is one step, and a question looks at all tanks. This is fine if there are only few questions.
  pattern: >-
    A question asks for tanks by their temperature, not by their number. So turn the list around and count tanks for each temperature.
  build: >-
    Collect all temperatures from the start and from the changes, and sort them without double ones. The place of a temperature in this list is its new small number. A Fenwick tree over these places holds the counts. For a change, take the tank away from its old place and add it to the new one. For a question from a to b, count all tanks below b + 1 and subtract all tanks below a.
  corners: >-
    The numbers a and b do not have to appear among the temperatures, so search for the place where they would stand. Both ends belong to the range. A tank can be set to the temperature that it already has. The same temperature can belong to many tanks.
complexity:
  time: O((n + q) log (n + q))
  space: O(n + q)
  why: Sorting takes this long. After that, each change and each question makes a few searches and walks of about 18 steps.
method:
  name: Counts by value in a Fenwick tree
  spot:
    - How many items have a value in a range
    - Values change between the questions
    - All values are known before you start
  steps:
    - Collect and sort all values that ever appear.
    - Store the number of items for each value in the tree.
    - For a change, subtract at the old value and add at the new one.
    - For a question, take the difference of two sums from the start.
  why: >-
    The tree always holds for each temperature the exact number of tanks that have it now, because each change corrects both counts. The tanks in the range from a to b are those below b + 1 without those below a. The number of tanks below x is the sum of the counts of all temperatures smaller than x. In the sorted list, these are exactly the places before the place where x would stand. So the two sums give the right number, even if a and b never appear.
ways:
  - name: Look at all tanks for each question
    time: O(n × q)
    note: The shortest code. Changes cost nothing.
  - name: Sorted list in blocks
    time: O(q √n)
    note: Works also when the values are not known before.
  - name: Fenwick tree over the values
    time: O((n + q) log (n + q))
    note: Short and fast, if you can read everything first.
tips:
  - "Read first, answer later. When you know all values, huge numbers become small places in a list."
  - Write one function that says how many values are smaller than x. With it, both ends of a range are simple.
  - Before you change an item, look up its old value. After you have stored the new one, it is gone.
twists:
  - change: Ask for the k-th warmest tank.
    then: Walk down in the tree and decide at each step whether k is in this half.
  - change: Ask only for tanks with numbers from i to j.
    then: Now there are two ranges. Sort the questions by time and split them into halves, or use a tree in a tree.
  - change: Ask for the sum of the temperatures in the range.
    then: Keep a second tree that stores the sums instead of the counts.
practice:
  name: Salary Queries
  url: https://cses.fi/problemset/task/1144
bug:
  hints:
    - In the samples, no tank is ever exactly at the upper end of a question.
    - One tank has 25 degrees, and somebody asks for 20 to 25. Which tanks are below 25?
  broken: 'answers.push(tanksIn(below(b)) - tanksIn(below(a)))'
  fixed: 'answers.push(tanksIn(below(b + 1)) - tanksIn(below(a)))'
  why: The function gives the values that are smaller than its number. With b itself, all tanks with exactly this temperature are left out, but they belong to the range. So ask for all values below b + 1.
---
An aquarium has `n` fish tanks. Each tank has a thermometer that measures very exactly, so the temperatures are given as large whole numbers.

During the day, `q` things happen one after another. Either the temperature of a tank changes, or a keeper asks a question. In a question, the keeper wants to know how many tanks have a temperature from `a` to `b` at this moment. Both ends are included.

## Input

The first line has `n` and `q`. The second line has the temperatures of the tanks 1 to `n` in the morning. Each of the next `q` lines is one of these:

- `set i t` means that tank `i` now has the temperature `t`.
- `ask a b` is a question.

## Output

For each question, print one line with the number of tanks.

## Limits

- `1 ≤ n, q ≤ 100,000`
- each temperature is from `1` to `1,000,000,000`
- `1 ≤ a ≤ b ≤ 1,000,000,000`
- there is at least one question
