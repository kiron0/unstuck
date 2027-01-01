---
title: Knead now and wait later
level: medium
topic: greedy
added: 2027-01-01T08:22:00+06:00
summary: Only one dough can be kneaded at a time, but all can rise together. In which order are you done first?
time: 3
memory: 256
samples: 2
notes:
  - Begin with the dough that rises for 6 minutes. It is kneaded after 2 minutes and ready after 8. The other one is kneaded after 5 minutes and ready after 7.
  - There is only one dough.
hints:
  - The time for kneading all doughs together is always the same. So what can the order change?
  - It changes when each dough starts to rise. Take two doughs that are kneaded one after the other. When is it better to swap them?
  - The one that needs more time to rise should start first. The time for kneading does not matter for the order. Sort by the rising time, from long to short.
quiz:
  options: [heaps, binary-search, two-pointers]
  tell: >-
    All tasks must be done, and only the order is free. Compare two neighbours, and find out when a swap helps.
thinking:
  limits: >-
    There are up to 200,000 doughs, so you cannot try orders. One sort and one walk are fast enough. The time can be up to 200,001,000,000,000 minutes, which is fine for normal numbers.
  slow: >-
    Try all orders, and compute for each one when the last dough is ready.
  pattern: >-
    The waiting can overlap, but the kneading cannot. So the kneading is the narrow place. A long rising time should begin early, so that it runs while you are still busy with other doughs.
  build: >-
    Sort the doughs by their rising time, the longest first. Go through them with a clock. Add the kneading time to the clock. The dough is ready at the clock plus its rising time. The answer is the latest of these moments.
  corners: >-
    The last dough to be ready is not always the last one in the order. So take the largest moment, and do not just look at the end. Doughs with the same rising time can be in any order.
complexity:
  time: O(n × log n)
  space: O(n)
  why: Sorting takes the most time, and the walk is a single loop.
method:
  name: Swap two neighbours to find the order
  spot:
    - One worker, and tasks that go on by themselves later
    - The end of the last task counts
    - The order is free
  steps:
    - Write down the end times for two neighbours.
    - Swap them and compare the later end.
    - Turn the result into a rule for sorting.
    - Walk once through the sorted list.
  why: >-
    Take any order with two neighbours x and y, where y rises at least as long as x, but x is kneaded first. Let s be the moment when the work on x begins. Then y is ready at s + knead x + knead y + rise y. This is the later one of the two, because x starts to rise earlier and does not rise longer. If you swap them, y is ready at s + knead y + rise y, which is earlier. And x is ready at s + knead y + knead x + rise x, which is not later than y was before. So the later end of the two does not get worse. All other doughs keep their times, because the two together need the same kneading time. By such swaps, every order can be turned into the sorted one, and it never gets worse on the way. So the sorted order is a best one.
ways:
  - name: Try all orders
    time: O(n! × n)
    note: Good for testing with up to eight doughs.
  - name: Guess the end
    time: O(n × log n + n × log T)
    note: For a guessed end time, each dough has a latest moment for its kneading to be finished. Sort by these moments, and check if all can be kept. This gives the same order.
  - name: Sort by the rising time
    time: O(n × log n)
    note: Short, and the proof is short too.
tips:
  - If you look for the best order, compare two neighbours. Everything else cancels out.
  - Check which numbers really appear in the comparison. Here, the kneading times fall out.
  - Use a small example where the two numbers of a task pull in different directions. It shows wrong rules quickly.
twists:
  - change: The sum of all end times should be small, not the latest one.
    then: Now the rising times do not matter at all. Sort by the kneading time, the shortest first.
  - change: Two people can knead.
    then: Then the work also has to be shared, and this is hard in general. Only for short times there is a good table.
  - change: After rising, each dough needs the only oven for some time.
    then: If each dough goes straight from kneading into the oven, there is a known rule by Johnson. With rising in between, it gets harder.
practice:
  name: Earliest Possible Day of Full Bloom
  url: https://leetcode.com/problems/earliest-possible-day-of-full-bloom/
bug:
  hints:
    - In the samples, the dough with the longest rising time also takes the longest in total.
    - One dough needs 10 minutes of kneading and 1 minute of rising. The other one needs 1 and 5. Try both orders.
  broken: 'doughs.sort((x, y) => y[0] + y[1] - x[0] - x[1])'
  fixed: 'doughs.sort((x, y) => y[1] - x[1])'
  why: The kneading time does not help a dough to overlap with the others. Only the rising time does, so only this one may decide the order.
---
For a party, you want to make `n` kinds of bread. For each one, you first knead the dough. Then it has to rise for some time, before it is ready for the oven.

You can knead only one dough at a time, and you finish it before you start with the next one. But rising needs no help. Any number of doughs can rise at the same time, while you go on kneading. Each dough starts to rise at the moment when you have finished kneading it.

You choose the order. After how many minutes can all doughs be ready for the oven?

## Input

The first line has `n`. Each of the next `n` lines has two numbers for one dough, the minutes for kneading and the minutes for rising.

## Output

Print the smallest number of minutes until all doughs are ready.

## Limits

- `1 ≤ n ≤ 200,000`
- each time is from `1` to `1,000,000,000`
