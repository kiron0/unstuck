---
title: Picnic days with enough friends
level: easy
topic: prefix-sums
added: 2027-01-01T15:22:00+06:00
summary: Each friend is free for one stretch of days. Count the days with at least k free friends in many ranges.
time: 2
memory: 256
samples: 2
notes:
  - Three friends are free from day 2 to 4, and a fourth one from day 4 to 6. So only the days 2, 3 and 4 have at least 2 friends.
  - Both friends are free on the days 3 and 4. Only day 3 is in the range.
hints:
  - How many friends are free on each day? Going through all days of each friend is too slow. What changes on the first day of a friend, and on the day after the last one?
  - On the first day, there is one more, and after the last day, there is one less. Note only these changes. A running total then gives the number for each day.
  - Now mark each day with 1 if it is good and with 0 if not. A second running total over these marks answers each question with one subtraction.
quiz:
  options: [binary-search, two-pointers, greedy]
  tell: >-
    Many stretches are added first, and then many questions about stretches follow. Running totals help on both sides.
thinking:
  limits: >-
    There are up to 200,000 friends, days and questions. Counting each day of each friend can take 40,000,000,000 steps, and so can counting each day of each question. With running totals, a few walks are enough.
  slow: >-
    For each friend, add 1 to each of their days. For each question, go through all days and count the good ones.
  pattern: >-
    Two different tools meet here. Noting only the changes turns many stretches into numbers for each day. And a running total turns numbers for each day into answers for stretches. In between, each day is simply checked.
  build: >-
    For a friend from day a to b, add 1 at day a and subtract 1 at day b + 1. Walk through the days with a running total. If it is at least k, the day is good. In the same walk, save how many good days there were up to each day. The answer for a question is the number up to its last day, minus the number up to the day before its first day.
  corners: >-
    The last day of a friend still counts, so the change belongs to the day after it. Make the list long enough for this. Exactly k friends are enough. A question can be about a single day.
complexity:
  time: O(n + q + d)
  space: O(d)
  why: Here, d is the number of days. Each friend needs two steps, each day one, and each question one subtraction.
method:
  name: Changes first, then two running totals
  spot:
    - Many stretches are laid on top of each other
    - Each point is then good or bad
    - Many questions count the good points in a range
  steps:
    - Note +1 at the start and -1 after the end.
    - Add up the changes from left to right.
    - Turn each total into 0 or 1.
    - Add these up too, and subtract for each question.
  why: >-
    Look at a fixed day. The running total up to this day has a +1 for each friend who started on this day or earlier. It has a -1 for each one whose last day is over. What is left is exactly the number of friends who are free on this day. So the check with k is right for every day. The second total counts the good days from day 1 up to some day. The good days from a to b are those up to b without those up to a - 1, and this is one subtraction. All stretches come before all questions, so the preparation has to be done only once.
ways:
  - name: Count every day
    time: O((n + q) × d)
    note: Good for testing.
  - name: Sort starts and ends
    time: O((n + q) × log n)
    note: Sorted starts and ends show between which days the number changes. This also works if there are 1,000,000,000 days.
  - name: Two running totals
    time: O(n + q + d)
    note: Three short loops, and no special tools.
tips:
  - If all changes come before all questions, think of preparation. If they are mixed, you need a tree.
  - Put the -1 on the day after the end. Writing it on the last day is the most common mistake.
  - Keep both totals apart in your head. The first one counts friends, and the second one counts days.
twists:
  - change: Each question has its own k.
    then: One row of marks is not enough. Sort the questions by k, and switch days on one after another in a Fenwick tree.
  - change: The friends change their plans between the questions.
    then: Use a tree over the days that can add to a stretch. But counting days with at least k is then much harder, and blocks of days are a good idea.
  - change: The longest row of good days in a range is asked.
    then: Number each row of good days. Rows that lie completely inside can be looked up with a table for the largest value, and the two at the ends are handled by hand.
practice:
  name: Karen and Coffee
  url: https://codeforces.com/problemset/problem/816/B
bug:
  hints:
    - In the samples, no day in a question has exactly k free friends.
    - There is one friend, and k is 1. On how many of this friend's days can you have a picnic?
  broken: 'good[day] = good[day - 1] + (friends > k ? 1 : 0)'
  fixed: 'good[day] = good[day - 1] + (friends >= k ? 1 : 0)'
  why: At least k means that exactly k is enough. The broken line asks for one friend more.
---
You are planning picnics for the next months. The days have the numbers from `1` to `200,000`. Each of your `n` friends has told you a first and a last day, and on all days between them, including both, this friend is free.

A day is good for a picnic if at least `k` friends are free.

Now you look at different parts of the calendar. You have `q` questions. Each one asks how many good days there are from day `a` to day `b`, including both.

## Input

The first line has `n`, `k` and `q`. Each of the next `n` lines has the first and the last day of a friend. Each of the next `q` lines has two numbers `a` and `b`.

## Output

Print the number of good days for each question on a line of its own.

## Limits

- `1 ≤ k ≤ n ≤ 200,000`
- `1 ≤ q ≤ 200,000`
- all days are from `1` to `200,000`, and no stretch ends before it begins
