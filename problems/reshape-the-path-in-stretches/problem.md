---
title: Reshape the path in stretches
level: medium
topic: prefix-sums
added: 2027-01-01T22:14:00+06:00
summary: In one step, a whole stretch of a path goes up or down by 1. How many steps give it the wanted shape?
time: 1
memory: 256
samples: 2
notes:
  - The places have to change by 1, 2 and 2. Raise all three places once, and then the last two once more.
  - The places have to change by -1 and 1. No single step can do both, so one step lowers the first place and another one raises the second place.
hints:
  - What matters is how much each place has to change. Write down these changes. Why are large equal changes next to each other cheap?
  - Look at the differences between neighbours in the row of changes, also at both ends, where nothing changes. What does one step do to these differences?
  - One step makes one difference larger by 1 and another one smaller by 1. In the end, all of them must be 0. How many steps are needed at least, and are they enough?
quiz:
  options: [greedy, stacks, segment-trees]
  tell: >-
    A step changes a whole stretch by the same amount. In the row of differences, this touches only two places, so the differences tell the number of steps.
thinking:
  limits: >-
    There are up to 200,000 places, and the heights go up to 1,000,000,000. So the number of steps can be gigantic. It must be computed and not played through.
  slow: >-
    Try all sequences of steps, from short to long, until the wanted shape comes up.
  pattern: >-
    A stretch in a row is a pair of places in the row of differences. So many different steps become one simple kind of step there.
  build: >-
    Compute for each place the wanted height minus the height now. Put a 0 before the first place and after the last one. Take the differences between neighbours. Their sum is 0, so the positive ones together are as large as the negative ones together. Add up the positive ones. This is the answer.
  corners: >-
    The place after the last one is important, because a stretch that is lowered at the end must come back to 0 there. If nothing has to change, the answer is 0. The sum can be larger than usual whole numbers in some languages.
complexity:
  time: O(n)
  space: O(n)
  why: One pass computes the changes, and another one their differences.
method:
  name: Count steps in the row of differences
  spot:
    - A step changes a whole stretch equally
    - The stretch can be chosen freely
    - The fewest steps are asked
  steps:
    - Write down the change for each place.
    - Add a 0 at both ends.
    - Take the differences of neighbours.
    - Add up the positive ones.
  why: >-
    If a stretch goes up by 1, the difference at its start grows by 1, and the difference right after its end gets smaller by 1. If it goes down, it is the other way round. All other differences stay the same. So each step can lower the sum of the positive differences by at most 1, and at least this many steps are needed. It is also enough. As long as not all differences are 0, there is a positive one and a negative one, because the sum is 0. Choose the stretch between them, and raise it or lower it, so that both come nearer to 0. Each such step lowers the sum by exactly 1.
ways:
  - name: Try all sequences of steps
    time: far too much
    note: Only for very short rows with small changes. Good for testing.
  - name: Split at the smallest change
    time: O(n²)
    note: If all changes are positive, raise the whole row by the smallest one, and go on with the parts between the zeros. This needs more work for both signs.
  - name: Differences of neighbours
    time: O(n)
    note: One sum, and no stretch must be chosen.
tips:
  - If whole stretches change, look at the differences. A stretch then has only two places.
  - Do not forget the two ends. Outside of the row, the change is 0.
  - Test your formula with a change only at the last place. This shows if the right end is handled.
twists:
  - change: Only raising is allowed, and all changes are positive.
    then: The answer is the same sum. There are enough stretches that only go up.
  - change: A step has a fixed length k.
    then: Go from left to right. The first place decides how often the first stretch is used, and so on. It may be impossible.
  - change: A stretch may go over the end and continue at the beginning.
    then: The two ends are neighbours now, so no 0 is added. But the whole circle can be changed first, and the best amount must be found.
practice:
  name: Minimum Number of Increments on Subarrays to Form a Target Array
  url: https://leetcode.com/problems/minimum-number-of-increments-on-subarrays-to-form-a-target-array/
bug:
  hints:
    - In the samples, the last place has to go up.
    - Try a path with one place that has to go down by 3. Which differences are there, and which one does the broken code leave out?
  broken: 'const changes = [...wanted.map((height, i) => height - now[i])]'
  fixed: 'const changes = [...wanted.map((height, i) => height - now[i]), 0]'
  why: After the last place, the change is 0 again. The broken line leaves out this last difference, so lowering at the end seems to be free.
---
A garden path has `n` places in a row, and each place has a height. You want to give the path a new shape, so you know the wanted height for each place too.

In one step, you choose a stretch of places next to each other. Then either all of them go up by 1, or all of them go down by 1. The stretch can have any length, and the heights may become negative in between.

What is the smallest number of steps?

## Input

The first line has `n`. The second line has the `n` heights now. The third line has the `n` wanted heights.

## Output

Print the smallest number of steps.

## Limits

- `1 ≤ n ≤ 200,000`
- all heights are from `0` to `1,000,000,000`
