---
title: K wrong pairs in the line
level: medium
topic: dynamic-programming
added: 2026-12-31T06:20:00+06:00
summary: People form a line for a photo. In how many lines does a taller one stand before a smaller one exactly k times?
time: 2
memory: 256
samples: 2
notes:
  - The lines are 1 3 2 and 2 1 3.
  - You can only swap two neighbours in the sorted line, and there are 199 such pairs.
hints:
  - Let the people come into the line one after another, from the smallest to the tallest. What changes when the next one steps in?
  - The new person is taller than all others. So every person behind counts as one new wrong pair. In a line with i - 1 people, this can be any number from 0 to i - 1, and each number belongs to exactly one place.
  - So the number of lines with j wrong pairs is the sum of i neighbouring entries of the last row. When j grows by 1, one entry comes in and one goes out.
quiz:
  options: [fenwick-trees, number-theory, backtracking]
  tell: >-
    You count orders by one small number, and the next person adds a free amount to it. A table over people and this number is enough.
thinking:
  limits: >-
    With 1,000 people, the number of lines has over 2,500 digits, so you cannot list them. The table has 1,000 rows with 10,000 entries. If each entry adds up to 1,000 others, this is too slow, but 10,000,000 entries with a few steps each are fine.
  slow: >-
    Build all lines and count the wrong pairs in each one. This works for about 8 people.
  pattern: >-
    It does not matter how the earlier people stand. The next one is taller than all of them, so only the place counts. That is why the number of wrong pairs is all you have to remember.
  build: >-
    Start with one person, who has one line with 0 wrong pairs. For each next person i, compute a new row. The entry j is the sum of the old entries from j - i + 1 to j. Keep this sum while j grows. Add the old entry j, and take away the old entry j - i as soon as it exists. Use the remainder everywhere.
  corners: >-
    There can be at most n × (n - 1) / 2 wrong pairs, and for a larger k the answer is 0. The table gives this by itself. After subtracting, the remainder can be negative, so add the modulus first. For k = 0, only the sorted line works.
complexity:
  time: O(n × k)
  space: O(k)
  why: There are n rows with k + 1 entries, and each takes two steps. Only the last row is stored.
method:
  name: Insert the largest one, sum over a window
  spot:
    - Count orders with a given number of inversions
    - The next item is larger than all others
    - Each entry is a sum of neighbours in the last row
  steps:
    - Insert the items from small to large.
    - Note what each place adds.
    - Write each entry as a sum over a window.
    - Move the window by one in and one out.
  why: >-
    Every line with i people comes from exactly one line with i - 1 people, if you take out the tallest one. The pairs among the others stay the same, and the tallest one makes a wrong pair with everyone behind. For each number of people behind, from 0 to i - 1, there is exactly one place. So the lines with j wrong pairs are the lines with j, j - 1 and so on until j - i + 1 wrong pairs of the row before, each one counted once. The window has these entries at every moment, because each step adds the new one and removes the one that is now too far away.
ways:
  - name: List all lines
    time: O(n! × n²)
    note: Good for testing with up to 8 people.
  - name: Table with a full sum for each entry
    time: O(n² × k)
    note: The same table, but with too much adding.
  - name: Table with a moving window
    time: O(n × k)
    note: Each entry takes two steps.
tips:
  - When you count orders, insert the largest or the smallest item last. Then its effect depends only on its place.
  - If neighbouring entries are sums over nearly the same range, use a moving window or sums from the beginning.
  - The numbers 1, 3, 5, 6, 5, 3, 1 for four people look the same from both sides. Use this as a quick test.
twists:
  - change: You want one line with exactly k wrong pairs.
    then: Go through the places from the front, and put the smallest person there that still leaves enough wrong pairs for the rest.
  - change: The wrong pairs must be even.
    then: For two or more people, it is exactly half of all lines, because swapping the first two always changes even to odd.
  - change: Only neighbours count as a wrong pair.
    then: These are other numbers (Eulerian numbers). A new tallest person either splits a good pair or a wrong one.
practice:
  name: K Inverse Pairs Array
  url: https://leetcode.com/problems/k-inverse-pairs-array/
bug:
  hints:
    - In the samples, k is so small that no entry ever leaves the window.
    - Two people can have 0 or 1 wrong pairs. What does the program think about 2?
  broken: 'if (j > person) window -= before[j - person]'
  fixed: 'if (j >= person) window -= before[j - person]'
  why: The person number i can add at most i - 1 wrong pairs. So the entry with the distance i must leave the window. The broken line forgets this for the very first entry, and it stays in the sum forever.
---
There are `n` people with different heights, and they stand in a line for a photo. The photographer wants the small ones in front and the tall ones behind.

A pair of people is wrong if the taller one stands somewhere in front of the smaller one. The two do not have to be neighbours.

How many of all possible lines have exactly `k` wrong pairs?

## Input

The first line has `n` and `k`.

## Output

Print the number of lines. It can be huge, so print the remainder after dividing by `1,000,000,007`.

## Limits

- `1 ≤ n ≤ 1,000`
- `0 ≤ k ≤ 10,000`
