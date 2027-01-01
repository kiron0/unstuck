---
title: Drinks for the box carriers
level: hard
topic: binary-search
added: 2027-01-02T03:16:00+06:00
summary: Each helper carries one box, and a few of them can get a drink that makes them stronger. How many boxes can go?
time: 2
memory: 256
samples: 2
notes:
  - The helper with strength 7 carries the box with 5 kilos, and the one with strength 4 carries the box with 3 kilos. For all three boxes, every helper would need a drink, but there is only one.
  - After a drink, the helper with strength 5 can carry 6 kilos.
hints:
  - Suppose you want to move exactly t boxes. Which boxes do you choose, and which helpers?
  - If t boxes are possible, fewer boxes are possible too. So you can guess t and check. In which order should the boxes be handed out for the check?
  - Begin with the heaviest of the t boxes. If the strongest free helper can carry it without a drink, this helper takes it. If not, somebody needs a drink. Who should get it, so that the strong ones stay free?
quiz:
  options: [greedy, matching, heaps]
  tell: >-
    If t items are possible, every smaller number is possible too. For a fixed t, it is clear which items to use, and a simple check is enough.
thinking:
  limits: >-
    There are up to 100,000 boxes and as many helpers. Trying all pairs is far too much. About 17 guesses with one pass each are fine.
  slow: >-
    Give each helper a box or none, with or without a drink, and try everything.
  pattern: >-
    The number of boxes can be guessed by halving. And with a fixed number, always take the lightest boxes and the strongest helpers.
  build: >-
    Sort the boxes from light to heavy, and the helpers from strong to weak. To check t, go through the t lightest boxes from heavy to light. Keep a list of helpers who can carry the box at least with a drink. Since the boxes get lighter, helpers only join the list, and they join from strong to weak. If the strongest one in the list can carry the box without a drink, this helper takes it. Otherwise, the weakest one in the list gets a drink and takes it. If the list is empty or no drink is left, t is too many.
  corners: >-
    There can be more boxes than helpers or the other way round. There can be no drinks, or the drink can add 0. Maybe no box can be carried at all. A helper in the list can carry each later box too, because those boxes are not heavier.
complexity:
  time: O((n + m) × log(n + m))
  space: O(n + m)
  why: Sorting takes this time. Each of the log(n) checks goes through at most n boxes and helpers once.
method:
  name: Guess the number, then hand out from hard to easy
  spot:
    - As many pairs as possible
    - A few helpers can be made stronger
    - More is always harder
  steps:
    - Guess how many can be done.
    - Take the easiest items and the best helpers.
    - Go from hard to easy.
    - Use the strongest without help, or the weakest with help.
  why: >-
    For t boxes, heavier boxes or weaker helpers never make it easier. So the lightest boxes and the strongest helpers are right. Now look at the heaviest box. If the strongest helper can carry it without a drink, give it to this helper. Every other plan can be changed to this by exchanging two boxes, because the strongest helper can do everything that the other one does. If nobody can carry it without a drink, one drink must be used. All helpers in the list can carry the box with it. So take the weakest one, since any stronger helper is at least as useful for the boxes that are left. After that, the same argument works for the next box. So the check says yes exactly when t boxes are possible.
ways:
  - name: Try everything
    time: far too much
    note: For about six boxes. Good for testing.
  - name: Halving with a sorted set
    time: O(n × log²(n))
    note: For each box, look for the weakest helper who can carry it with a drink in a sorted set. Easy in languages that have one.
  - name: Halving with a list that is open at both ends
    time: O(n × log(n))
    note: The list stays sorted by itself, because helpers join from strong to weak.
tips:
  - If more is always harder, guess the number and check it. The check is often much easier than the question.
  - Use rare help where it is needed, and give it to the weakest one who can use it.
  - Going from hard to easy, somebody who fits now fits for everything that follows.
twists:
  - change: Each drink has its own strength.
    then: This is much harder, because it matters who gets which drink.
  - change: A helper can carry several boxes, one after the other.
    then: Only the strongest helper matters, and the rest can sit down.
  - change: Each box has a price, and the sum should be high.
    then: Guessing the number does not help any more. Think of a network with costs.
practice:
  name: Maximum Number of Tasks You Can Assign
  url: https://leetcode.com/problems/maximum-number-of-tasks-you-can-assign/
bug:
  hints:
    - In the samples, it does not matter who gets the drink.
    - Try boxes with 7 and 6 kilos, helpers with the strengths 6 and 4, and one drink that adds 3. Who should carry the heavier box?
  broken: 'strongest++'
  fixed: 'able.pop()'
  why: The drink should go to the weakest helper who can do it. The broken line gives it to the strongest one, who could carry the next box without it.
---
For a move, `n` boxes must be carried down the stairs, and there are `m` helpers. Each box has a weight, and each helper has a strength. A helper can carry a box if their strength is at least the weight of the box. Each helper carries at most one box, and nobody carries a box together with somebody else.

There are also `k` energy drinks. One drink makes a helper stronger by `e`. Each helper can have at most one drink.

How many boxes can be carried down at most?

## Input

The first line has `n`, `m`, `k` and `e`. The second line has the `n` weights. The third line has the `m` strengths.

## Output

Print the largest number of boxes.

## Limits

- `1 ≤ n, m ≤ 100,000` and `0 ≤ k ≤ m`
- all weights and strengths and `e` are from `0` to `1,000,000,000`
