---
title: Nights along the river
level: medium
topic: prefix-sums
added: 2027-01-01T23:16:00+06:00
summary: Each day you paddle at least a and at most b places. At how many places can you spend a night?
time: 1
memory: 256
samples: 2
notes:
  - From place 0, you can reach place 2, and then the places 4 and 5. From both of them, you can go on to place 7. Place 1 is too near to the start, and at the places 3 and 6 you cannot sleep.
  - You can reach place 2. From there, the places 4 and 5 are in reach, but you cannot sleep there. So place 6 is not possible.
hints:
  - Look at one place. From which places can you come there in one day? They lie next to each other.
  - You only need to know if at least one of these places is possible. What changes when you go from one place to the next?
  - Keep the number of possible places in this range. When you move on by one, one place comes into the range and one leaves it. So you never have to look through the whole range.
quiz:
  options: [graphs, binary-search, backtracking]
  tell: >-
    Whether a place is possible depends on a whole range of earlier places. The range moves along with the place, so a running count is enough.
thinking:
  limits: >-
    There are up to 200,000 places, and a day can be up to 200,000 places long. Looking at all pairs of places takes far too many steps. Each place has to be done in a few steps.
  slow: >-
    For each place, look at all earlier places in reach, and see if one of them is possible.
  pattern: >-
    The ranges for two places next to each other are almost the same. Only the two ends change.
  build: >-
    Mark place 0 as possible. Go through the places from left to right, and keep the number of possible places that lie between a and b places behind you. At each place, first add the mark of the place a behind, and then take away the mark of the place b + 1 behind. If the number is above 0 and you can sleep here, mark the place and count it.
  corners: >-
    Near the start, the range reaches over the edge, and these places do not count. A distance of exactly a and a distance of exactly b are both allowed. The start itself is not counted. If a and b are equal, the range has only one place.
complexity:
  time: O(n)
  space: O(n)
  why: Each place is added to the running count once and taken away once.
method:
  name: A running count over answers that you already have
  spot:
    - An answer depends on a range of earlier answers
    - The range moves forward with each step
    - Only a sum, a count or "at least one" is needed
  steps:
    - Write down the range for one place.
    - Add the answer that comes into the range.
    - Take away the answer that leaves it.
    - Compute the answer for this place.
  why: >-
    To be at place i in the evening, you must have slept at a place between i - b and i - a the night before. All these places are smaller than i, so their marks are final when you get to i. When you go from i - 1 to i, the range moves by one. The place i - a is new, and the place i - b - 1 is gone. So after these two changes, the count is exactly the number of possible places in the range. The place i is possible exactly when this count is above 0 and sleeping is allowed.
ways:
  - name: Look at all places in reach
    time: O(n × b)
    note: Simple, but too slow if the days can be long. Good for testing.
  - name: Search with a border
    time: O(n)
    note: Go through the possible places in order, and mark everything in reach. Remember how far you have looked already, so that no place is checked twice.
  - name: Running count
    time: O(n)
    note: One number moves along with the range.
tips:
  - When an answer uses a range of earlier answers, do not loop over the range. Use a running count or sums from the beginning.
  - Check both ends of the range with a small example where a and b are equal.
  - For "at least one", a count is easier than true and false, because a count can also go down.
twists:
  - change: You want to know the number of ways to reach the last place.
    then: Keep the sum of the ways in the range in place of the count of marks.
  - change: The fewest nights to the last place are asked.
    then: Keep the smallest value of a moving range, with a queue that stays sorted.
  - change: You can also paddle back.
    then: The order from left to right is lost. Search in waves, and remove places that are already done.
practice:
  name: Jump Game VII
  url: https://leetcode.com/problems/jump-game-vii/
bug:
  hints:
    - In the samples, no place needs a day of exactly b places.
    - Try four free places with a = 3 and b = 3. Place 3 can be reached in one day. Which place does the broken code take away from the count?
  broken: 'near -= possible[i - most] ?? 0'
  fixed: 'near -= possible[i - most - 1] ?? 0'
  why: A day of exactly b places is allowed. The place leaves the range only one step later.
---
You go down a river by canoe. Along the river there are the places `0` to `n - 1`, and you start at place `0`. At some places you can put up your tent, and at others you cannot.

Each day, you paddle down the river by at least `a` and at most `b` places. Then you must sleep, so the place where you stop must allow a tent.

Look at all possible trips. At how many places can you spend a night? The start does not count.

## Input

The first line has `n`, `a` and `b`. The second line has `n` characters, one for each place. A `.` means that you can sleep there, and a `#` means that you cannot. The first character is always `.`.

## Output

Print the number of places where you can spend a night.

## Limits

- `2 ≤ n ≤ 200,000`
- `1 ≤ a ≤ b < n`
