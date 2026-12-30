---
title: Two trains become one
level: medium
topic: dynamic-programming
added: 2026-12-30T09:20:00+06:00
summary: At a switch, the wagons of two trains are put into one new train. In how many ways could this have happened?
time: 1
memory: 256
samples: 2
notes:
  - The wagons came from the first, the second, the first, the second and the first train. No other way fits.
  - After the first wagon, the new train needs a c, but both trains have another wagon at the front.
hints:
  - Look at the first wagon of the new train. From which train can it come? What if both trains begin with this letter?
  - Then you have to follow both choices. But after some wagons, what do you really need to know about the past?
  - Only how many wagons came from the first train. The number from the second one follows from the length. So count the ways for each pair of numbers, and build them up from smaller pairs.
quiz:
  options: [two-pointers, binary-search, trees]
  tell: >-
    At each step, there are up to two choices, and different choices soon lead to the same situation. Then their counts can be joined.
thinking:
  limits: >-
    Each train has up to 2,000 wagons. If both trains look alike, there are more ways than anybody can list, but there are only four million pairs of numbers.
  slow: >-
    Take the next wagon from the first or the second train whenever it fits, and follow all choices to the end.
  pattern: >-
    If you have taken i wagons of the first train and j of the second one, the next wagon of the new train is number i + j + 1. It does not matter in which order they came.
  build: >-
    Let ways[i][j] be the number of ways to build the first i + j wagons from i wagons of the first and j wagons of the second train. The last wagon came from the first train if its letter equals letter i there, which gives ways[i - 1][j]. Or it came from the second one if it equals letter j there, which gives ways[i][j - 1]. Add both. One row for all j is enough if you go through i from the outside.
  corners: >-
    If both trains have the right letter, both cases count, so add them and do not choose. The first cell is 1, because there is one way to build nothing. In the first row and the first column, only one of the two trains is used.
complexity:
  time: O(n × m)
  space: O(m)
  why: Here n and m are the lengths of the two trains. Each pair of numbers needs two comparisons, and only one row is stored.
method:
  name: A table over two beginnings
  spot:
    - Two rows are mixed, and each one keeps its order
    - The next step has up to two choices
    - The past only matters through two counts
  steps:
    - Say in one sentence what a cell means.
    - Ask where the last item came from.
    - Add the cells for all possible answers.
    - Keep only the row that is needed.
  why: >-
    Take any way to build the first i + j wagons from i and j wagons. Its last wagon came either from the first train or from the second one. Without it, a way for one wagon less is left, with i - 1 and j or with i and j - 1. And each such smaller way can be made longer if the letter fits. So the ways are split into two groups without overlap, and each group has exactly the size of a smaller cell. From small to large, all cells get the right number.
ways:
  - name: Follow all choices
    time: O(2^(n + m))
    note: Good for checking with a few wagons.
  - name: A full table
    time: O(n × m)
    note: Easy to print. For each cell, you see which train the last wagon can come from.
  - name: One row
    time: O(n × m)
    note: The old value of a cell is the one from the row before, and its left neighbour is already new.
tips:
  - Always taking the first train when both fit goes wrong. Try the trains "aab" and "aac" with the new train "aaacab" by hand.
  - If the lengths do not add up, the answer is 0 at once. Here, they always do.
  - The question "is there a way at all?" uses the same table with yes and no in place of numbers.
twists:
  - change: Print one possible way.
    then: Walk back from the last cell. At each cell, go to a neighbour that is not 0.
  - change: There are three trains.
    then: Use a cell for each triple of numbers. This works for up to about 200 wagons in each train.
  - change: At most three wagons in a row may come from the same train.
    then: Add to each cell from which train the last wagon came, and how many in a row.
practice:
  name: Interleaving String
  url: https://leetcode.com/problems/interleaving-string/
bug:
  hints:
    - In the samples, there is never a wagon that could come from both trains.
    - Both trains have a single wagon with the letter a, and the new train is "aa". How many ways are there?
  broken: 'ways[j] = fromFirst || fromSecond'
  fixed: 'ways[j] = (fromFirst + fromSecond) % 1000000007'
  why: The broken line takes the second case only if the first one has no way. If both are possible, the ways of the second case get lost.
---
At a small station, two freight trains came in at the same time. Each wagon has a letter on its side for what it carries, and several wagons can have the same letter.

Behind the station, both tracks meet at a switch. One wagon after another rolled over it, sometimes from the first train and sometimes from the second one. Within each train, the wagons kept their order. So all wagons became one long train.

You see the new train and have a list of the two old ones. But nobody has written down which wagon came from which train. In how many ways could it have happened?

## Input

The first line has the letters of the first train from front to back. The second line has those of the second train, and the third line those of the new train.

## Output

Print the number of ways modulo `1,000,000,007`. If the new train cannot be made of the two trains, print `0`.

## Limits

- each of the two trains has from `1` to `2,000` wagons
- the new train has as many wagons as both trains together
- all letters are from `a` to `z`
