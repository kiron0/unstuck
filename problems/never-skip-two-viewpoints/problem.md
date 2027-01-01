---
title: Never skip two viewpoints
level: hard
topic: binary-search
added: 2027-01-01T10:20:00+06:00
summary: Choose stops on a trail with the best average score, but never skip two viewpoints in a row.
time: 3
memory: 256
samples: 2
notes:
  - Stop at the viewpoints with 6, 8 and 9. The average is 23 / 3 = 7.666..., and this times 1000 is 7666 after rounding down.
  - Only the first viewpoint is skipped. The average is 10.
hints:
  - Taking the best score each time does not work, because the number of stops changes too. What would be easier to answer than "what is the best average"?
  - Guess an average x. Is there a choice with an average of at least x? Subtract x from each score. What must be true for the sum of a good choice now?
  - The sum must be at least 0. So find the largest sum with a small table. For each viewpoint, keep the best sum if you stop there and the best sum if you skip it. Then halve the range of guesses.
quiz:
  options: [dynamic-programming, greedy, two-pointers]
  tell: >-
    The best average of a choice is asked, and the number of chosen things is free. Guess the average, and the question turns into a simple sum.
thinking:
  limits: >-
    There are up to 100,000 viewpoints, so a table over places and numbers of stops has 10,000,000,000 fields. But the answer is a whole number up to 1,000,000,000. Halving this range takes only 30 guesses, and each one may walk along the whole trail.
  slow: >-
    For each possible number of stops, compute the largest sum with exactly this number. Then compare all the averages.
  pattern: >-
    If an average of x is possible, then every smaller demand is met too. So the guesses are split into a first part that works and a second part that does not. And an average of at least x means that the scores minus x add up to at least 0.
  build: >-
    To stay with whole numbers, multiply all scores by 1000. For a guess x, each viewpoint has the value 1000 × score - x. Walk along the trail with two numbers. If you stop here, the best sum is the value plus the larger one of both old numbers. If you skip this viewpoint, you must have stopped at the one before. At the end, take the larger one and compare it with 0.
  corners: >-
    The first viewpoint can be skipped, and the last one too. With two viewpoints, one of them is enough. Since n is at least 2, it is never possible to skip everything.
complexity:
  time: O(n × log(1000 × m))
  space: O(n)
  why: Here, m is the highest score. Each guess needs one walk along the trail, and the range of guesses is halved each time.
method:
  name: Guess the average and look at the sum
  spot:
    - The best average or the best ratio is asked
    - The number of chosen things is not fixed
    - Without the average, it would be a simple sum
  steps:
    - Guess an average x.
    - Subtract x from each value.
    - Find the largest possible sum under the rules.
    - If it is at least 0, try a larger x, and otherwise a smaller one.
  why: >-
    Take any allowed choice with k stops and the sum s. Its average is at least x exactly if s is at least k × x. This is the same as saying that s - k × x is at least 0. And this number is the sum of the scores after x was subtracted from each one. So some choice has an average of at least x exactly if the largest of these new sums is at least 0. The number of stops is no longer in the question, because each stop pays for itself. If x works, every smaller x works as well. So the halving finds the last whole number that works, and this is the best average times 1000, rounded down.
ways:
  - name: Try all choices
    time: O(2^n)
    note: Only for very short trails.
  - name: Table with the number of stops
    time: O(n²)
    note: The largest sum for each number of stops. Good for testing.
  - name: Guess and check
    time: O(n × log(1000 × m))
    note: Each check is a small table with two numbers.
  - name: Jump to the average
    time: O(n × few rounds)
    note: Start with any choice, take its average as x, and find the best choice for this x. Its average is the next x. Stop if nothing changes. It usually takes only a few rounds.
tips:
  - With averages and ratios, try to move everything to one side and compare with 0.
  - Multiply by 1000 first if three decimal places are asked. Then everything stays whole and exact.
  - Check that the guess 0 always works and the highest guess never does. Then the halving cannot run out of its range.
twists:
  - change: You may skip up to three viewpoints in a row.
    then: The idea is the same. Keep one number for each possible count of skipped viewpoints since the last stop.
  - change: The middle score of the stops should be as large as possible, not the average.
    then: Guess the middle score. Each viewpoint with at least this score counts +1, and each other one counts -1. Then the largest sum must be above 0.
  - change: Each viewpoint also has a time, and you want the best score per minute.
    then: For the guess x, the value is the score minus x × time. The rest stays the same.
practice:
  name: Average and Median
  url: https://atcoder.jp/contests/abc236/tasks/abc236_e
bug:
  hints:
    - In both samples, the best choice stops at the last viewpoint.
    - The trail has the scores 5, 9 and 1. Where should you stop, and does the code allow it?
  broken: 'return stop >= 0'
  fixed: 'return Math.max(stop, skip) >= 0'
  why: The last viewpoint can be skipped if you stopped at the one before. The broken line only looks at choices that end with a stop.
---
A trail passes `n` viewpoints. Each of them has a score from other walkers. You do not want to stop at all of them, but you have one rule. You never skip two viewpoints in a row.

So of any two viewpoints next to each other, you stop at one at least. You may skip the first one and also the last one.

You want the average score of your stops to be as high as possible. What is the best average?

To avoid long decimal numbers, multiply the best average by `1000` and round it down to a whole number.

## Input

The first line has `n`. The second line has `n` numbers, the scores along the trail.

## Output

Print the best average times `1000`, rounded down.

## Limits

- `2 ≤ n ≤ 100,000`
- each score is from `1` to `1,000,000`
