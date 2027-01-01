---
title: Waffles from many irons
level: easy
topic: binary-search
added: 2027-01-01T07:24:00+06:00
summary: Irons of different speed bake at the same time. After how many seconds are there w waffles?
time: 2
memory: 256
samples: 2
notes:
  - After 5 seconds, the irons have made 2, 1 and 2 waffles, which is 5. After 6 seconds, they have made 3, 2 and 3, which is 8.
  - Both irons finish their first waffle after 5 seconds.
hints:
  - Turn the question around. If you know the time, how many waffles are ready by then?
  - An iron that needs s seconds makes time / s waffles, rounded down. Add this up for all irons. What happens to the sum if the time gets longer?
  - The sum never gets smaller. So there is a border, before which there are too few waffles and after which there are enough. Find it by halving.
quiz:
  options: [heaps, greedy, prefix-sums]
  tell: >-
    The answer is hard to compute directly, but easy to check for a given time. And once a time is enough, every later one is enough too.
thinking:
  limits: >-
    The answer can be up to 1,000,000,000,000,000 seconds. You cannot go through the seconds one by one. But halving this range takes only about 50 steps, and each check looks at 200,000 irons.
  slow: >-
    Go from second to second, and count the finished waffles each time.
  pattern: >-
    Computing the time from the number of waffles is hard, because of the rounding. Computing the number of waffles from the time is easy. Such a reversed question, together with "more time never hurts", is the sign for a search by halving.
  build: >-
    Keep a low border with too few waffles, and a high border with enough. Start with 0 and with the time in which the fastest iron alone makes all waffles. Take the middle, and count the waffles. If there are enough, the middle is the new high border, and otherwise the new low border. Stop when the borders are next to each other, and print the high one.
  corners: >-
    There may be more waffles at the end than needed, because several irons finish in the same second. Exactly w waffles are enough. The sum can get huge, so stop adding when it reaches w.
complexity:
  time: O(n × log T)
  space: O(n)
  why: T is the largest possible time. Each of the about 50 steps goes through all irons once.
method:
  name: Guess the answer and check it
  spot:
    - The smallest time, size or number that is enough
    - A single guess is easy to check
    - A larger guess never makes it worse
  steps:
    - Write a check for one guess.
    - Find a guess that is too small and one that is enough.
    - Halve the range between them.
    - Print the smaller end of the good side.
  why: >-
    For one iron, the number of finished waffles is time / s, rounded down. It never falls when the time grows, and so the sum of all irons never falls either. That is why the seconds are split into two parts, first the ones with too few waffles and then the ones with enough. At each step, the low border stays in the first part and the high border in the second one, because the check decides which one moves. The range gets half as long each time. When the borders are next to each other, the high one is the first second with enough waffles. The first high border is right as well, because the fastest iron alone makes w waffles in this time.
ways:
  - name: Second by second
    time: O(n × T)
    note: Good for testing with short times.
  - name: Heap of finishing times
    time: O(w × log n)
    note: Always take the iron that finishes next. This is fine for some million waffles.
  - name: Halve the time
    time: O(n × log T)
    note: Only the check and a few lines around it.
tips:
  - Say in words what the two borders mean, and keep it true all the time. Then there are no mistakes by one.
  - In the check, use "at least", because exactly enough is enough.
  - Choose a high border that surely works, and not just a large number.
twists:
  - change: Each iron can make at most m waffles before it breaks.
    then: Use the smaller one of time / s and m in the check. The rest stays the same.
  - change: Each iron needs some time to get hot first.
    then: Subtract this time before you divide, and count 0 if it is negative.
  - change: You can buy faster irons for some money.
    then: For a fixed time, compute how much money you need. Then search for the smallest time that you can afford.
practice:
  name: Factory Machines
  url: https://cses.fi/problemset/task/1620
bug:
  hints:
    - In the samples, there are more waffles at the end than needed.
    - Two irons need 2 and 4 seconds, and you want 3 waffles. How many are there after 4 seconds?
  broken: 'if (baked(middle) > waffles) high = middle'
  fixed: 'if (baked(middle) >= waffles) high = middle'
  why: If there are exactly as many waffles as needed, the time is enough. The broken line asks for one waffle more.
---
At the school fair, there are `n` waffle irons on the table. They are of different age, so each one needs its own time for a waffle. Iron `i` needs `s` seconds for each of its waffles.

All irons start at the same moment. When a waffle is done, the iron starts with the next one at once.

You need `w` waffles. After how many seconds are at least `w` waffles done?

## Input

The first line has `n` and `w`. The second line has `n` numbers, the seconds that each iron needs for one waffle.

## Output

Print the smallest number of seconds.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ w ≤ 1,000,000,000`
- each iron needs from `1` to `1,000,000` seconds for a waffle
