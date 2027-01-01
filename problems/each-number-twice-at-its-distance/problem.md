---
title: Each number twice at its distance
level: medium
topic: backtracking
added: 2027-01-01T12:23:00+06:00
summary: Put two cards of each number into a row, so that the number is also their distance. Find the largest row.
time: 2
memory: 256
samples: 2
notes:
  - The two cards with 4 are 4 places apart, those with 3 are 3 places apart, and so on.
  - Both cards must be neighbours, and there is only one way.
hints:
  - Fill the row from left to right. If you put a card on the first free place, where must its partner go?
  - The partner has only one possible place. If this is taken or outside the row, the number does not fit here. In which order should you try the numbers to get the largest row?
  - Try large numbers first. If you get stuck later, take the last pair away again and try the next smaller number. The first complete row is the answer.
quiz:
  options: [greedy, bitmask-dp, dynamic-programming]
  tell: >-
    A few things have to be placed by strict rules, and a choice shows only later if it was good. So try, and take back.
thinking:
  limits: >-
    There are at most 10 numbers, so the row has at most 20 places. There are 10! = 3,628,800 orders of the numbers. But most of them fail after a few cards, so only a small part is really tried.
  slow: >-
    Make all orders of the 20 cards, and keep those that follow the rule.
  pattern: >-
    The first free place must be filled by the first card of some pair. For if its partner stood further to the left, this place would already be taken. So each step is only a choice of a number, and both places follow.
  build: >-
    Sort the numbers from large to small. Look for the first free place. Try each unused number there. If the place for its partner is inside the row and free, put both cards down and go on. If this fails, take both away and try the next number. If no place is free any more, the row is complete.
  corners: >-
    There may be no solution, and then you print -1. A number can be so large that its partner never fits. When you take a pair back, free both places and not only the first one.
complexity:
  time: O(n!)
  space: O(n)
  why: In the worst case, all orders of the numbers are tried. In practice, the two fixed places for each pair stop nearly all of them very early.
method:
  name: First free place, largest number first
  spot:
    - Everything must fit exactly
    - One choice fixes other places too
    - The largest or smallest solution in order is asked
  steps:
    - Find the first free place.
    - Try the choices from the best to the worst.
    - Go on with the rest, and stop at the first success.
    - Take the choice back completely if it fails.
  why: >-
    The search fills the first free place in every step. So all places before it are already final. At this place, the numbers are tried from large to small, and for each of them, all ways to complete the row are searched before a smaller one is tried. So the first complete row that is found has the largest possible number at the first place. Among these rows, it has the largest possible one at the second place, and so on. This is exactly the largest row in this order. Nothing is skipped, because a free place can only be filled by a first card, and all unused numbers are tried there. So if the search ends without a row, there is none.
ways:
  - name: All orders of cards
    time: O((2n)!)
    note: Hopeless even for 10 numbers.
  - name: Choose places for each number
    time: O((2n)^n)
    note: Go through the numbers, not through the places. This finds all solutions as well, but the largest row is not found first.
  - name: First free place
    time: O(n!)
    note: Very few choices survive, and the first row found is the best.
  - name: Sets of free places
    time: O(4^n)
    note: Write the taken places as a binary number, and remember the sets that failed. This helps if there is no solution.
tips:
  - Always fill the place that leaves the fewest choices. The first free place is often a good one.
  - If the best solution in order is asked, try the best choice first and stop at the first success.
  - Write the lines that take something back right next to those that put it down.
twists:
  - change: The number of all rows is asked.
    then: Do not stop at the first row, but count and go on.
  - change: The number 1 is used only once.
    then: Treat it as a pair without a partner. All other rules stay. This is the version on LeetCode.
  - change: There must be exactly d other cards between two cards with the number d.
    then: The distance is now d + 1. This puzzle is named after C. Dudley Langford, who saw it in the blocks of a playing child.
practice:
  name: Construct the Lexicographically Largest Valid Sequence
  url: https://leetcode.com/problems/construct-the-lexicographically-largest-valid-sequence/
bug:
  hints:
    - In the samples, the first try never has to be taken back.
    - With the numbers 1 to 5, the first try gets stuck, and a pair has to leave again. Which places must be free after this?
  broken: 'row[at] = 0'
  fixed: 'row[at] = row[at + number] = 0'
  why: Each pair takes two places. If only the first one is freed, the place of the partner looks taken, and good solutions get lost.
---
You have `n` different numbers. For each number, there are two cards with it. So there are `2n` cards, and you put them into one row with `2n` places.

There is one rule. The two cards with the number `d` must be exactly `d` places apart. So if the first one is at place `p`, the second one must be at place `p + d`.

Find a row that follows the rule. If there are several, take the largest one. This means that the first card should have the largest possible number. If this is still not clear, the second card should have the largest possible number, and so on.

## Input

The first line has `n`. The second line has the `n` different numbers.

## Output

Print the `2n` numbers of the largest row. If no row follows the rule, print `-1`.

## Limits

- `1 ≤ n ≤ 10`
- each number is from `1` to `19`
