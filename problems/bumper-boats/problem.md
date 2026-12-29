---
title: Bumper boats
level: medium
topic: stacks
added: 2026-12-29T22:17:00+06:00
summary: Boats on a canal drive left or right and bump into each other. Which ones are still moving at the end?
time: 2
memory: 256
samples: 2
notes:
  - Boats 2 and 3 meet, and boat 2 goes on with 7 - 4 = 3. Boat 1 drives left and boat 4 drives right, so nobody meets them.
  - Both boats have the same energy, so both stop. Nothing is moving any more.
hints:
  - Which two boats can meet at all? Look at a boat that drives left. Which boat does it meet first?
  - It meets the closest boat on its left side that drives right and is still moving. After that, it may meet the next one. Which boats must you remember while you go from left to right?
  - Put boats that drive right onto a stack. A boat that drives left bumps into the top of the stack, again and again, until it stops or the stack is empty.
quiz:
  options: [binary-search, tries, graphs]
  tell: >-
    Each new item can only affect the last one that is still open, and then the one before it.
thinking:
  limits: >-
    There are up to 200,000 boats. One boat can stop many others, but each boat stops only once.
  slow: >-
    Search the row for two neighbours that drive towards each other, let them bump, and begin again. With many boats, this takes n × n steps.
  pattern: >-
    The boats that drive right wait for somebody from the other side. The last one that started to wait is the first one to be hit. This is exactly the order of a stack.
  build: >-
    Go through the boats from left to right. If a boat drives right, push it onto the stack. If it drives left, look at the top of the stack while the boat still has energy. Take the smaller energy away from both. If the boat on the stack has no energy left, pop it. In the end, print all boats with energy.
  corners: >-
    A left boat can stop many right boats, so you need a loop and not a single test. With equal energy, both stop, and the loop must end. A left boat with nothing on the stack drives on forever. Two boats with the same direction never meet, and neither do a left boat and a right boat behind it.
complexity:
  time: O(n)
  space: O(n)
  why: Each bump stops at least one boat, so there are at most n bumps.
method:
  name: A stack of waiting items
  spot:
    - Items cancel each other out, and the closest open one comes first
    - Something on the right decides about things on the left
    - After one item is removed, the one before it is next
  steps:
    - Push items that wait for a partner.
    - Let a new item work on the top, and pop what is finished.
    - Repeat this while both sides have something left.
    - What is left on the stack never found a partner.
  why: >-
    All boats have the same speed, so a boat never catches up with another one in the same direction. Take a left boat. Between it and the closest right boat that still moves, everything has stopped or drives left. So these two meet next, no matter what happens elsewhere. You can also think of brackets. A right boat with energy 5 is five opening brackets, and a left boat with energy 3 is three closing ones. Each bracket has exactly one possible partner, so the order in which you match them does not change the result.
ways:
  - name: Search for a pair again and again
    time: O(n²)
    note: Good for checking.
  - name: A linked list of boats
    time: O(n)
    note: After a bump, step back to the neighbour on the left. Works, but needs more care.
  - name: A stack
    time: O(n)
    note: One pass and very little code.
tips:
  - Store the numbers of the boats on the stack, and keep the energy in the list. Then you can change it in place.
  - Write down all pairs of directions, and mark the one in which something happens. There is only one.
  - Test one strong left boat behind many weak right boats, and the same thing the other way round.
twists:
  - change: The winner of a bump keeps all of its energy.
    then: Compare the two, and remove the weaker one. The loop stays the same.
  - change: The boats are not given in the order of their places.
    then: Sort them by place first, and print them in the old order at the end.
  - change: When does each boat stop?
    then: Two boats that meet do so after half of their distance. Save this time when a boat loses its last energy.
practice:
  name: Asteroid Collision
  url: https://leetcode.com/problems/asteroid-collision/
bug:
  hints:
    - In the samples, no boat bumps twice.
    - A strong boat drives left, and three weak ones come towards it. How many of them does it meet?
  broken: 'if (waiting.length && energy[boat] > 0) {'
  fixed: 'while (waiting.length && energy[boat] > 0) {'
  why: The broken line allows only one bump for each boat that drives left. But if it still has energy after that, it meets the next boat on the stack.
---
`n` bumper boats are on a long canal, all at different places. At the same moment, they start with the same speed. Some drive to the left (`<`), and some to the right (`>`). Each boat has a certain amount of energy.

When two boats meet, they bump. The boat with less energy stops for good and is taken out of the water. The other one drives on, but it loses as much energy as the stopped boat had. If both have the same energy, both stop.

Which boats are still moving in the end, and with how much energy?

## Input

The first line has `n`. The second line has the energy of each boat, from left to right. The third line has `n` characters, the directions in the same order.

## Output

For each boat that never stops, print its number and its energy at the end, in the order of the numbers. If there is none, print `0`.

## Limits

- `1 ≤ n ≤ 200,000`
- each energy is a number from `1` to `1,000,000,000`
