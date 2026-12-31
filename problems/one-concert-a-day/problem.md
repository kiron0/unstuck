---
title: One concert a day
level: medium
topic: heaps
added: 2026-12-31T19:22:00+06:00
summary: Each concert is played every day for some time. You go to one concert a day. How many different ones can you hear?
time: 3
memory: 256
samples: 2
notes:
  - Go to the second concert on day 1, to the first one on day 2 and to the third one on day 3.
  - All three of the first concerts must be heard on days 1 and 2, so one of them is lost. The last one fits on day 3.
hints:
  - Go through the days one after another. On some day, several concerts are open that you have not heard. Does it matter which one you choose?
  - Two open concerts can both be heard today. One is played for one more day, and the other for a whole month. Which one should wait?
  - Always take the open concert that ends first. Keep the last days of all open concerts in a heap. Each morning, add the concerts that start, and throw out the ones that are over. If nothing is open, jump to the next start.
quiz:
  options: [greedy, matching, dynamic-programming]
  tell: >-
    New options appear over time, and each day you need the one that ends first among those that are open. This is exactly what a heap of last days gives you.
thinking:
  limits: >-
    There are up to 200,000 concerts, and the days go up to 1,000,000,000. So you cannot look at every day, and you cannot look at all concerts on each day. Sorting and a heap are fine.
  slow: >-
    On each day, go through all concerts, and take the open one with the earliest last day. This is right, but it takes n steps for each day.
  pattern: >-
    A concert that can be heard today can also be heard on any later day until its end. So all open concerts are the same for today, and they differ only in how long they can wait. The one with the least time left has to go first.
  build: >-
    Sort the concerts by their first day. Keep the current day and an empty heap of last days. If the heap is empty, set the day to the next start. Put all concerts that have started by now into the heap. Remove those that ended before today. If one is left, take the smallest last day, count it, and go on to the next day.
  corners: >-
    A concert can still be heard on its last day. After removing old concerts, the heap can be empty, and then no day is used. Jump over long gaps without concerts.
complexity:
  time: O(n × log n)
  space: O(n)
  why: Each concert goes into the heap once and leaves it once. Each day that is looked at takes a concert or throws one out.
method:
  name: Take the open one that ends first
  spot:
    - Each job fits into a window of days
    - One job for each day, all of the same length
    - As many jobs as possible
  steps:
    - Sort the jobs by their start.
    - Go day by day, and jump over empty times.
    - Add what starts, and drop what is over.
    - Take the job with the earliest end.
  why: >-
    Take a best plan, and look at the first day on which it does not do what this method does. The method takes concert A, the open one with the earliest end. If the plan stays at home on this day, let it hear A today. If it hears A later, that later day becomes free, so nothing is lost. If the plan hears some other concert B today, and A on a later day, swap them. B ends no earlier than A, and it is open already, so the later day fits for B. If the plan never hears A, replace B with A. In each case, the plan stays as good, and it now agrees with the method for one more day. Going on like this turns the best plan into the plan of the method.
ways:
  - name: Look at all concerts each day
    time: O(days × n)
    note: The same rule without a heap. Good for testing with few days.
  - name: Next free day from the end
    time: O(n × log n)
    note: Sort by the last day, and give each concert the first free day from its start on, found with union-find. For large day numbers, you need a map.
  - name: Matching of concerts and days
    time: O(n × m)
    note: A right model for much harder rules, but far too slow here.
  - name: Heap of last days
    time: O(n × log n)
    note: One walk through the days that matter.
tips:
  - Sorting by the last day and going through the concerts is not enough. You must also decide on which day you go, and an early start can block others.
  - When days are huge, but events are few, let the clock jump to the next event.
  - A rule like "earliest end first" is easy to test. Try to swap two choices, and check that nothing gets worse.
twists:
  - change: You can go to two concerts a day.
    then: Take up to two concerts from the heap each day. Everything else stays the same.
  - change: Each concert has a value, and you want the largest total.
    then: Go through the concerts from the most valuable one, and take each one that still fits. Test this with the way of augmenting chains or with union-find over free days.
  - change: You want the plan and not only the number.
    then: Store the number of the concert in the heap together with its last day, and write down the day when you take it.
practice:
  name: Maximum Number of Events That Can Be Attended
  url: https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended/
bug:
  hints:
    - In the samples, all days are numbers with one digit.
    - How does TypeScript sort a list of lists if you do not say how? Compare 9 and 10.
  broken: 'concerts.sort()'
  fixed: 'concerts.sort((p, q) => p[0] - q[0])'
  why: Without a rule, everything is compared as text. Then a concert that starts on day 10 comes before one that starts on day 9, and the earlier one is found too late.
---
In summer, your town is full of music. There are `n` different concerts. Concert `i` is played every evening from day `a` to day `b`, always in the same way, so you only want to hear it once.

You can go to at most one concert each evening.

How many different concerts can you hear?

## Input

The first line has `n`. Each of the next `n` lines has `a` and `b`, the first and the last day of one concert.

## Output

Print the largest possible number of different concerts.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ a ≤ b ≤ 1,000,000,000`
