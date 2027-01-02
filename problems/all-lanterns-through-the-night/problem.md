---
title: All lanterns through the night
level: hard
topic: binary-search
added: 2027-01-02T12:20:00+06:00
summary: Batteries can move between lanterns every minute. How long can all lanterns shine at once?
time: 1
memory: 256
samples: 2
notes:
  - The first lantern uses the battery with 3 minutes, and then the one with 1 minute. The second lantern does the same with the batteries of 2 and 2 minutes. All 8 minutes are used.
  - The batteries have 11 minutes together. For 4 minutes, three lanterns would need 12. For 3 minutes, each lantern can use one of the larger batteries.
hints:
  - Suppose somebody says that all lanterns should shine for t minutes. How many minutes of light are needed in total? How much can one battery give at most in this time?
  - So for a given t, there is a simple sum. If this sum is large enough, can you always make a plan for the batteries?
  - If t minutes are possible, are t - 1 minutes possible too? How can you use this to find the largest t without trying all of them?
quiz:
  options: [greedy, heaps, two-pointers]
  tell: >-
    For a fixed time, the check is a simple sum. And if a time works, every shorter time works too.
thinking:
  limits: >-
    The batteries can have up to 1,000,000,000 minutes each, so playing minute by minute is too slow. But a guess for the time can be checked with one walk over the batteries, and about 47 guesses are enough.
  slow: >-
    In each minute, put the fullest batteries into the lanterns, until there are not enough batteries with power.
  pattern: >-
    The question for the largest time is hard, but the question if a given time is possible is easy. And the answers change only once from yes to no.
  build: >-
    For a guess t, each battery can give at most t minutes, because it is in only one lantern at a time. So add up the smaller one of t and the power of each battery. If this is at least n × t, the time t is possible. Begin with a range from 0 to the sum of all batteries divided by n. Take the middle, and keep the half in which the border must be.
  corners: >-
    A very large battery cannot help in two lanterns at the same time, so its power must be cut at t. The sum can be about 100,000,000,000,000. The number of batteries can be the same as the number of lanterns, and then the smallest battery decides.
complexity:
  time: O(m × log(s))
  space: O(m)
  why: Each guess reads all m batteries, and s is the largest possible time.
method:
  name: Guess the time and check a sum
  spot:
    - The largest value that is still possible is wanted
    - A fixed value is easy to check
    - Smaller values always work too
  steps:
    - Guess a time in the middle.
    - Cut each supply at this time.
    - Compare the sum with the need.
    - Keep the half with the border.
  why: >-
    If all n lanterns shine for t minutes, they use n × t minutes of power, and no battery gives more than t of them. So the sum must be large enough. The other way round, suppose the cut sum is at least n × t. Write the time of the first lantern as a line of t minutes, and put the lines of all lanterns one behind the other. Now lay the cut batteries one behind the other along this long line. A battery can go over the end of one lantern into the next one. Then it is used at the end of the first lantern's time and at the beginning of the second lantern's time. Because it has at most t minutes, these two parts never happen at the same time. So this is a real plan. And a plan for t minutes also contains a plan for each shorter time, so halving the range is right.
ways:
  - name: Minute by minute
    time: O(t × m × log(m))
    note: Always use the n fullest batteries. Good for testing with small numbers.
  - name: Guess the time
    time: O(m × log(s))
    note: Easy to write and to prove.
  - name: Sort and take away
    time: O(m × log(m))
    note: While the largest battery has more than its fair share of the sum, give it to one lantern for the whole time and go on with the rest.
tips:
  - If a question asks for the largest possible value, try to answer it for a fixed value first.
  - A supply that can only be used at one place at a time is never worth more than the whole time.
  - When you look for the last value that works, round the middle up, so that the range always gets smaller.
twists:
  - change: A battery must stay in the lantern in which it was put first.
    then: Then the batteries must be split into groups with large sums. This is a very hard question for many batteries.
  - change: Each lantern needs two batteries at the same time.
    then: Count each lantern as two lanterns. Everything else stays the same.
  - change: You can buy more batteries of one minute.
    then: For a wanted time, the missing part of the sum is the number of batteries to buy.
practice:
  name: Maximum Running Time of N Computers
  url: https://leetcode.com/problems/maximum-running-time-of-n-computers/
bug:
  hints:
    - In the samples, no battery has much more power than the others.
    - Try two lanterns with one battery of 10 minutes and one of 1 minute. How long can both lanterns shine?
  broken: 'usable += battery'
  fixed: 'usable += Math.min(battery, minutes)'
  why: A battery cannot be in two lanterns at the same time. So it can never give more minutes than the whole time.
---
In a garden, there are `n` lanterns, and all of them should shine at the same time. You have `m` batteries, and you know for each one how many minutes it lasts.

At the beginning, you put one battery into each lantern. After each full minute, you can take batteries out of lanterns and put in other ones, as you like. You can also put a used battery into another lantern. This takes no time. But there is only one battery in a lantern at a time, and batteries cannot be charged again.

How many minutes can all `n` lanterns shine together at most?

## Input

The first line has `n` and `m`. The second line has the `m` numbers of minutes.

## Output

Print the largest number of minutes.

## Limits

- `1 ≤ n ≤ m ≤ 100,000`
- each battery lasts from `1` to `1,000,000,000` minutes
