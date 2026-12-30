---
title: The canal with one mouth
level: easy
topic: stacks
added: 2026-12-30T22:30:00+06:00
summary: Boats wait in a narrow canal with only one way in and out. Can they leave in the order that is planned?
time: 1
memory: 256
samples: 2
notes:
  - The boats 1 and 2 go in, and boat 2 leaves. Then boat 3 goes in and leaves. At the end, boat 1 leaves.
  - Boat 3 leaves first, so 1 and 2 are both in the canal. Boat 2 lies in front of boat 1, so boat 1 cannot leave next.
hints:
  - Which boats can leave the canal at a given moment? Is it ever more than one?
  - Look at the next boat of the plan. If it has not arrived yet, which boats must go in before it leaves? If it has arrived, where must it be?
  - Keep the boats in the canal as a pile. For each boat of the plan, let new boats in until this one is inside. Then it must be the last one in the pile. If it is not, the plan does not work.
quiz:
  options: [queues, greedy, linked-lists]
  tell: >-
    The boat that came in last must always leave first. This is how a pile works, and you only have to play through what happens.
thinking:
  limits: >-
    There are up to 200,000 boats. Each of them goes in once and out once, so 400,000 moves are enough if you never try anything twice.
  slow: >-
    At each moment, try both moves, letting a boat in or out, and go back if the order is wrong. The number of tries can double with every boat.
  pattern: >-
    There is never a real choice. If the next boat of the plan is at the mouth, it has to leave now, because a new boat would block it. If it is not, only a new boat can help.
  build: >-
    Go through the plan. As long as the wanted boat has not arrived, let the next boat in, put it on the pile and write down i. Now compare the last boat of the pile with the wanted one. If they are the same, take it off and write down o. If not, stop and print this boat.
  corners: >-
    With one boat, the moves are always io. If the plan begins with the last boat, all boats must go in first, and then only the order from last to first works. Boats that came in long ago can still be in the pile at the very end.
complexity:
  time: O(n)
  space: O(n)
  why: Each boat goes onto the pile once and leaves it at most once.
method:
  name: Play it through with a pile
  spot:
    - Only the newest item can be taken out
    - A given order of leaving has to be checked
    - Each step is forced
  steps:
    - Look at the next wanted item.
    - Put new items on the pile until it is there.
    - Check that it lies on top.
    - Take it off and go on.
  why: >-
    Suppose that the wanted boat is at the mouth. If another boat went in first, this one would have to leave before the wanted boat, and the plan would be broken. So the wanted boat must leave at once. If the wanted boat has not arrived, no other boat may leave before it, so all that can happen is that the next boat goes in. If it is in the canal but not at the mouth, a boat in front of it would have to leave first, and nothing can change that. So the moves are the only possible ones, and the first problem that shows up is a real one.
ways:
  - name: Try all moves and go back
    time: O(2ⁿ)
    note: Only for a few boats. Good for testing.
  - name: Look for a forbidden group of three
    time: O(n²)
    note: The plan fails if a boat leaves and after it two earlier boats leave in the order in which they came in.
  - name: Play it through with a pile
    time: O(n)
    note: One walk through the plan, and it also gives you the moves.
tips:
  - If a process looks like many choices, check first whether each step is forced. Then you can simply play it through.
  - A list with push and pop is a pile. In most languages you do not need anything else.
  - Collect the moves in a list and join them at the end. Adding letters to a long text one by one can be slow in some languages.
twists:
  - change: How many different orders of leaving are possible for n boats?
    then: Each one is a correct row of open and closed brackets, so the answer is a Catalan number.
  - change: The canal has room for only k boats.
    then: Play it through in the same way, and stop if the pile gets higher than k.
  - change: There are two canals, and each boat can use either of them.
    then: Two boats that would block each other need different canals. Join them by a line and check whether two colours are enough.
practice:
  name: Validate Stack Sequences
  url: https://leetcode.com/problems/validate-stack-sequences/
bug:
  hints:
    - In the samples, no new boat has to go in after an early boat has left.
    - Boat 2 leaves, and then boat 1. How many boats have arrived so far? What does the program think?
  broken: 'arrived = boat'
  fixed: 'arrived = Math.max(arrived, boat)'
  why: The broken line forgets boats when an early one leaves. After boat 1 has left, it thinks that only one boat has arrived so far. So boats that came in long ago go into the canal a second time.
---
An old canal ends at a wall, so there is only one mouth. It is so narrow that boats lie one behind the other. A boat can only leave if no other boat lies between it and the mouth.

The boats 1 to `n` arrive in this order. Each one goes into the canal when it is let in, and it leaves once. Between two arrivals, boats in the canal may leave.

The harbour office has a plan with the order in which the boats should leave. Find out whether this is possible.

## Input

The first line has `n`. The second line has the numbers 1 to `n` in the order in which the boats should leave.

## Output

If the plan works, print the moves in one line without spaces, `i` for each boat that goes in and `o` for each boat that goes out. There is only one way to do it.

If the plan does not work, print the number of the first boat in the plan that cannot leave when it should.

## Limits

- `1 ≤ n ≤ 200,000`
