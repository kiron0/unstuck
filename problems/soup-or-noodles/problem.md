---
title: Soup or noodles
level: easy
topic: queues
added: 2026-12-31T23:20:00+06:00
summary: The plates stand in a fixed order. Whoever does not like the first one goes to the back of the queue. Who gets nothing?
time: 2
memory: 256
samples: 2
notes:
  - The first person wants soup, but the first plate has noodles. So this person goes to the back. In the end, everybody finds a plate.
  - One person gets soup and one gets noodles. Then only somebody who wants soup is left, and the next plate has noodles.
hints:
  - Play a small case with paper. When does the queue stop moving for good?
  - The first plate waits until somebody wants it. Does it matter where in the queue this person stands?
  - Count how many people want each kind. For each plate in order, take one person away from the right number. If this number is already 0, nobody will ever take this plate, and everybody who is left stays hungry.
quiz:
  options: [stacks, greedy, two-pointers]
  tell: >-
    People come to the front again and again. When a queue goes round and nothing else changes, ask which numbers are enough to describe it.
thinking:
  limits: >-
    There are up to 200,000 people. Before each plate is taken, nearly the whole queue can go round, so there can be 10,000,000,000 moves or more. Two numbers for the people and one walk over the plates are enough.
  slow: >-
    Keep the queue and do what the story says. Stop when the whole queue went round and nobody took the plate.
  pattern: >-
    The queue goes round until somebody takes the first plate. So only one thing matters, namely if there is still somebody who wants it. The order of the people has no effect on the answer.
  build: >-
    Count the people who want soup and the people who want noodles. Walk along the plates. If nobody is left for the kind of this plate, stop. Otherwise lower the count of this kind by 1. The answer is the sum of both counts at the end.
  corners: >-
    When a plate is stuck, all plates behind it are blocked too, even if somebody wants them. If all plates are taken, the answer is 0. It is possible that nobody gets anything.
complexity:
  time: O(n)
  space: O(1)
  why: One walk over the people, one over the plates, and only two counts.
method:
  name: Count instead of playing the queue
  spot:
    - A queue in which people go to the back
    - Only a few different kinds of people
    - The front changes, but nobody disappears without a reason
  steps:
    - Find out what makes the queue move on.
    - Check if the order really matters.
    - Keep one count for each kind.
    - Stop at the first thing that nobody wants.
  why: >-
    While the first plate stays, the people only move in a circle. So each of them comes to the front once in every round. If at least one person wants the plate, one such person takes it within one round. This lowers the count of this kind by 1, and the others are still there. If nobody wants it, no round will ever change this, so the process is over. After each plate, the counts are the same as in the real queue, whichever person took it. That is why the order never matters.
ways:
  - name: Play it
    time: O(n²)
    note: A real queue with a counter for the people who went to the back in a row. Good for testing.
  - name: Remove from a list
    time: O(n²)
    note: Search the first person who wants the plate and take them out. The order is not needed, so this is wasted work.
  - name: Count both kinds
    time: O(n)
    note: Two numbers and a few lines.
tips:
  - If a process goes round, look for the numbers that stay the same during a round.
  - Test your idea by changing the order of the people. If the answer stays the same, you can throw the order away.
  - Be careful with the difference between skipping one item and stopping everything.
twists:
  - change: There are 1,000 kinds of plates.
    then: The same idea works with one count for each kind.
  - change: You want to know who gets which plate.
    then: Now the order matters. Keep a queue of places for each kind, and remember where the last person was taken from.
  - change: The cook may throw away one plate that nobody wants.
    then: Go on after the first stuck plate, and stop at the second one.
practice:
  name: Number of Students Unable to Eat Lunch
  url: https://leetcode.com/problems/number-of-students-unable-to-eat-lunch/
bug:
  hints:
    - In the samples, no plate behind a stuck plate would find somebody who wants it.
    - Two people want soup. The first plate has noodles, and the second one has soup. Can anybody reach the second plate?
  broken: 'if (waiting[plate] === 0) continue'
  fixed: 'if (waiting[plate] === 0) break'
  why: The broken line skips a plate that nobody wants. But in the canteen, this plate stays in front, and nobody can take a plate behind it.
---
In a canteen, `n` people stand in a queue. Each of them wants either soup or noodles. The cook has put `n` plates in a row, and only the first plate can be taken.

When it is your turn and the first plate has what you want, you take it and leave. Then the next plate is the first one. If you do not want this plate, you go to the back of the queue and wait for your next turn.

At some point, all plates are gone, or nobody in the queue wants the first plate. How many people get nothing?

## Input

The first line has `n`. The second line has `n` letters for the people from the front of the queue to the back. The third line has `n` letters for the plates from the first to the last. The letter `S` means soup, and `N` means noodles.

## Output

Print the number of people who get nothing.

## Limits

- `1 ≤ n ≤ 200,000`
