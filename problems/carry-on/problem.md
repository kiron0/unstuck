---
title: Carry-on
level: medium
topic: dynamic-programming
added: 2026-12-28T15:55:00+06:00
summary: Pack the things that bring the most joy into one bag, when the weights are far too big for a table.
time: 2
memory: 256
samples: 2
notes:
  - The first two things weigh 990 grams together and bring a joy of 80.
  - The only thing is too heavy, so the bag stays empty.
hints:
  - You may know this puzzle with a table over the weight. How big would that table be here?
  - Look at the other number. The joy of all things together is small. Can the table be about joy?
  - For each total joy, keep the lightest way to reach it. Add the things one by one. At the end, find the largest joy that is light enough.
quiz:
  options: [greedy, binary-search, bitmask-dp]
  tell: >-
    You take each thing or leave it, and different choices can lead to the same total. That is a knapsack. The limits show which of the two numbers belongs in the table.
thinking:
  limits: >-
    Up to 100 things, so trying every choice is hopeless. The bag can hold a billion grams, so a table over weight is hopeless too. But the joy adds up to at most 50,000. That number is small on purpose.
  slow: >-
    The usual table stores the best joy for each weight. With a billion columns and 100 rows it takes 100 billion steps, and most columns are never reached.
  pattern: >-
    When one number is too large for a table, swap the question. In place of "most joy for this weight", ask "least weight for this joy". Both questions hold the same information, but the second table is tiny.
  build: >-
    `lightest[joy]` starts with `0` for joy `0` and infinity for the rest. For each thing, go through the joys from high to low and check whether adding it gives a lighter way. The answer is the last joy that fits into the bag.
  corners: >-
    Go from high to low. In the other direction a thing can build on itself and gets packed twice. An empty bag is always allowed, so the answer is at least `0`.
complexity:
  time: O(n × J)
  space: O(J)
  why: J is the total joy, at most 50,000. Each thing passes once over the table.
method:
  name: Swap the value and the limit
  spot:
    - Take each item or leave it, with one budget
    - The budget is far too large for a table
    - The total value is small
  steps:
    - Make a table over the small number. Here it is the joy.
    - Store the least weight for each joy. Nothing taken means joy `0` and weight `0`, and everything else starts at infinity.
    - For each item, go from the highest joy down and try to add it.
    - 'Read the answer from the top: the highest joy whose weight fits.'
  why: >-
    Of all selections with the same joy, only the lightest one matters, because whatever fits next to a heavier one also fits next to it. For each item there are two cases, taken or not, and the table keeps the better one. So after the last item, every entry is the true minimum.
ways:
  - name: Try every selection
    time: O(2ⁿ)
    note: Up to about 25 things.
  - name: Most joy for each weight
    time: O(n × c)
    note: The usual table. It is right when `c` is small.
  - name: Least weight for each joy
    time: O(n × J)
    note: Right when the total joy is small.
tips:
  - Write down both products, items times weight and items times value, before you choose a table.
  - 'Say the loop direction aloud: down means once, up means as often as you like.'
  - Two tables, one for the old and one for the new item, are always safe. Use a single one only when that works.
twists:
  - change: Every thing is there without end
    then: Let the loop run upwards, so that a thing may build on itself.
  - change: Both numbers are huge
    then: With up to 40 things, split them into two halves and combine the results.
  - change: You must know what to pack
    then: Remember for each item and joy whether it was taken, and walk back from the answer.
practice:
  name: Knapsack 2
  url: https://atcoder.jp/contests/dp/tasks/dp_e
bug:
  hints:
    - Try a bag for 1000 grams and one thing with 400 grams and a joy of 10, next to something heavy.
    - After you have added a thing at joy 10, what does the loop see when it reaches joy 20?
  broken: for (let joy = things[i + 1]; joy <= top; joy++) {
  fixed: for (let joy = top; joy >= things[i + 1]; joy--) {
  why: Going upwards, the loop reads values that already contain the current thing, so it packs the same thing again. Going downwards, it reads only values from before.
---
You fly with one bag, and the airline allows `c` grams. At home you have `n` things you would love to take. Each has a weight in grams and a joy, and there is only one of each.

Find the highest total joy you can pack without going over the limit.

## Input

The first line has `n` and `c`. Each of the next `n` lines has the weight and the joy of one thing.

## Output

Print the highest total joy.

## Limits

- `1 ≤ n ≤ 100`
- `c` and every weight are between `1` and `1,000,000,000`
- Every joy is between `1` and `500`
