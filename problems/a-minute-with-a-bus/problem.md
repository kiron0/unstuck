---
title: A minute with a bus
level: medium
topic: binary-search
added: 2027-01-02T01:16:00+06:00
summary: Three bus lines come every a, b and c minutes. In which minute does a bus come for the n-th time?
time: 1
memory: 256
samples: 2
notes:
  - The minutes with a bus are 2, 3, 4, 6, 8 and so on. In minute 6, buses of two lines come, but the minute counts once.
  - Only the minutes 7, 14, 21 and so on have a bus.
hints:
  - Turn the question around. How many minutes up to m have a bus? If you can answer this quickly, you can look for the right m.
  - Up to m, there are m / a minutes with a bus of the first line, rounded down. If you add this for all lines, which minutes are counted too often?
  - Subtract the minutes with two lines at once. They are the multiples of the least common multiple. What happens to a minute with all three lines? Then find the smallest m with at least n minutes.
quiz:
  options: [number-theory, two-pointers, greedy]
  tell: >-
    Counting up to a limit is easy, and the count never goes down when the limit grows. So the n-th place can be found by halving.
thinking:
  limits: >-
    The number n can be 1,000,000,000, so going from minute to minute is too slow. The answer is at most n times the smallest of the three numbers, so at most 100,000,000,000,000. Halving this range takes about 47 steps.
  slow: >-
    Go through the minutes, and count each one that can be divided by a, b or c.
  pattern: >-
    The n-th item of a mixed list is hard to find directly. But the number of items up to a limit comes from a short formula.
  build: >-
    Compute the least common multiples of each pair and of all three numbers. The count up to m is the sum of the single counts, minus the three pair counts, plus the count for all three. Search between 1 and n times the smallest number. If the count for the middle is at least n, the answer is there or to the left. Otherwise it is to the right.
  corners: >-
    Two or three lines can have the same interval. One interval can be a multiple of another one. The least common multiple of all three numbers can be up to 1,000,000,000,000,000. For the middle of two large numbers, do not use operations that cut numbers to 32 binary places.
complexity:
  time: O(log(n × a))
  space: O(1)
  why: Each step halves the range and uses a fixed number of divisions.
method:
  name: Find the n-th item by counting
  spot:
    - The n-th number with some property is asked
    - It is easy to count up to a limit
    - The numbers are too large to go through
  steps:
    - Write a function that counts up to m.
    - Find a range that holds the answer.
    - Halve the range with the count.
    - Return the smallest m with enough items.
  why: >-
    The formula is right for each single minute. A minute with one line is counted once. A minute with two lines is counted twice by the single counts and taken away once. A minute with all three lines is counted three times, taken away three times, and added once. So each minute with a bus counts exactly once. The count never goes down when m grows, and it grows by at most 1 for each minute. So there is a first m where it reaches n, and this minute itself must have a bus. Halving finds exactly this first place.
ways:
  - name: Minute by minute
    time: O(n × a)
    note: Simple, and good for testing.
  - name: Jump from bus to bus
    time: O(n)
    note: Keep the next time for each line, and always take the smallest one. Much better, but still too slow for a large n.
  - name: Count and halve
    time: O(log(n × a))
    note: The size of n hardly matters.
tips:
  - If the n-th item is asked, first try to count all items up to a limit.
  - For "at least one of these", add the single counts, subtract the pairs and add the triples.
  - Compute a least common multiple as a / gcd × b. Dividing first keeps the numbers small.
twists:
  - change: Only minutes with exactly one line count.
    then: Change the formula. Each pair is subtracted twice, and all three together are added three times.
  - change: There are ten lines.
    then: Go through all 1,023 groups of lines. Groups with an odd size are added, and the others are subtracted.
  - change: The first bus of each line comes at its own time.
    then: Counting one line is still easy. For two lines at once, you need the first common minute from their remainders.
practice:
  name: Ugly Number III
  url: https://leetcode.com/problems/ugly-number-iii/
bug:
  hints:
    - In the first sample, no minute up to the answer has all three lines. The second sample comes out right only by luck.
    - Try the intervals 2, 3 and 4 with n = 8. How often does the broken code count minute 12?
  broken: 'return single - pairs'
  fixed: 'return single - pairs + Math.floor(m / all)'
  why: A minute with all three lines is added three times and taken away three times. Without the last part, it does not count at all.
---
At a bus stop, there are three lines. The buses of the first line come every `a` minutes, so in the minutes `a`, `2a`, `3a` and so on. The second line comes every `b` minutes, and the third one every `c` minutes.

Make a list of all minutes in which at least one bus comes. If several buses come in the same minute, it is in the list only once.

What is the `n`-th minute in this list?

## Input

The first line has `n`, `a`, `b` and `c`.

## Output

Print the `n`-th minute with a bus.

## Limits

- `1 ≤ n ≤ 1,000,000,000`
- `1 ≤ a, b, c ≤ 100,000`
