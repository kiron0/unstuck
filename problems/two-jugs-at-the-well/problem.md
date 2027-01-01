---
title: Two jugs at the well
level: medium
topic: number-theory
added: 2027-01-01T06:23:00+06:00
summary: Measure exactly c litres with two jugs by filling, emptying and pouring. Find the smallest number of steps.
time: 2
memory: 256
samples: 2
notes:
  - Fill the large jug, pour 3 litres over, and empty the small jug. Pour the other 2 litres over, and fill the large jug. Pour 1 litre over. Now it holds 4 litres.
  - Both jugs hold an even number of litres. So every amount that you can get is even too.
hints:
  - Play around with the jugs of 3 and 5 litres. After filling one of them, which steps make sense, and which ones only take you back?
  - There are only two sensible plans. Either you always fill the first jug and pour it into the second one, or the other way around. The receiving jug is emptied whenever it is full.
  - Play both plans until one of the jugs holds c litres, and count the steps. If both jugs are back at the start, c is not possible in this plan. Print the smaller number.
quiz:
  options: [graphs, greedy, dynamic-programming]
  tell: >-
    Two fixed amounts are added and taken away again and again. Which amounts can appear depends only on the common divisors of both numbers.
thinking:
  limits: >-
    Each jug can hold up to 1,000,000 litres. There are up to about 4,000,000 states in which one jug is empty or full. A search over them works, but it needs a lot of memory. Playing the two plans needs only a few numbers.
  slow: >-
    Search in waves over all pairs of amounts, with six possible moves for each pair.
  pattern: >-
    After each step, one of the jugs is empty or full. From such a state, most moves lead back to the start or to a state with one full jug. If you leave them out, only one new move is left. So the whole problem is two walks in opposite directions.
  build: >-
    Write a function for one plan. Begin with the first jug full, and count 1 step. As long as no jug holds c litres, pour as much as fits, and count 1 step. If you are still not done, fill the first jug if it is empty, or empty the second one if it is full. Again, this is 1 step. If the first one is empty and the second one is full at the same time, stop, because this plan has no answer. Call the function twice.
  corners: >-
    If c is the size of a jug, 1 step is enough. If c is larger than both jugs, it is not possible. If both jugs have the same size, only this size can be measured. If c is not a multiple of the largest common divisor, print -1.
complexity:
  time: O(a + b)
  space: O(1)
  why: One plan fills the first jug at most b times and empties the second one at most a times. Between these steps, it pours.
method:
  name: Two plans, one in each direction
  spot:
    - Two containers without marks
    - Fill, empty and pour are the only moves
    - The fewest steps are wanted
  steps:
    - Check which moves do not lead back.
    - Write down the plan that is left.
    - Play it in both directions.
    - Take the shorter one.
  why: >-
    Start with the first jug full and the second one empty. Emptying the first one leads back to the start, and filling the second one gives two full jugs. From there, you can only get to states that a single step also reaches from the start. So you have to pour. After pouring, the first jug is empty or the second one is full. In both cases, undoing the last move makes no sense, and filling or emptying the wrong jug leads to one of the easy states again. Only the move of the plan is left. So a shortest way never leaves the plan that it has begun. There are only two beginnings, so there are two plans. In the first one, the total amount is always a multiple of a minus a multiple of b. So every amount is a multiple of the largest common divisor. By the lemma of Bezout, all such multiples up to the larger jug do appear.
ways:
  - name: Search in waves
    time: O(a × b)
    note: Good for testing with small jugs.
  - name: Play both plans
    time: O(a + b)
    note: Only the two amounts are stored.
  - name: Extended Euclid
    time: O(log(a + b))
    note: If you know how often the first jug is filled and how often the second one is emptied, you can count the steps without playing. The extended method of Euclid gives these numbers.
tips:
  - Before you write a search, play the first steps by hand. Often there is hardly any choice.
  - Think of a stop for the case that is not possible. Otherwise, the loop never ends.
  - Try both directions. The shorter plan does not always begin with the larger jug.
twists:
  - change: You only want to know if it is possible.
    then: Check that c is not larger than the larger jug, and that it is a multiple of the largest common divisor.
  - change: The c litres may be spread over both jugs.
    then: Then c can be up to a + b. Stop when the sum of both amounts is c.
  - change: There are three jugs.
    then: Now there are many sensible moves, and two plans are not enough. Search in waves over the amounts.
practice:
  name: Pouring water
  url: https://www.spoj.com/problems/POUR1/
bug:
  hints:
    - In the first sample, the shorter plan begins with the first jug.
    - Swap the jugs of the first sample, so that the small one comes first. Should the answer change?
  broken: 'const steps = play(a, b, c)'
  fixed: 'const steps = Math.min(play(a, b, c), play(b, a, c))'
  why: The broken line only plays the plan that begins with the first jug. The plan in the other direction can be shorter.
---
You stand at a well with two empty jugs. The first one holds exactly `a` litres and the second one holds exactly `b` litres. There are no marks on them.

In one step, you can do one of these things:

- fill one jug completely at the well
- empty one jug completely
- pour water from one jug into the other one, until the first one is empty or the other one is full

At the end, one of the jugs must hold exactly `c` litres. It does not matter which one, and how much is in the other one.

How many steps do you need at least?

## Input

The first line has `a`, `b` and `c`.

## Output

Print the smallest number of steps, or `-1` if it is not possible.

## Limits

- `1 ≤ a, b, c ≤ 1,000,000`
