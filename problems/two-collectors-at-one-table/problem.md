---
title: Two collectors at one table
level: medium
topic: games
added: 2027-01-02T12:18:00+06:00
summary: Two people take things in turn, but each values them differently. By how much do you lead?
time: 1
memory: 256
samples: 2
notes:
  - You take the second thing and get 5. Then the other one takes the third thing and gets 2. You take the first thing and get 1. So your lead is 5 + 1 - 2 = 4.
  - You take one thing and get 3, and the other one takes the other thing and gets 4. So your lead is -1.
hints:
  - Suppose there are two things. One is worth 5 to you and nothing to the other collector. The other thing is worth 4 to both of you. Which one do you take first?
  - If you take a thing, two good things happen for you. Which two? What is a thing really worth to you then?
  - Ask the same for the other collector. What do you find if you compare both answers?
quiz:
  options: [greedy, heaps, dynamic-programming]
  tell: >-
    Two players take turns, and each of them wants the largest lead. What one player takes is lost for the other one.
thinking:
  limits: >-
    There are up to 200,000 things, so nobody can look at all orders of moves. There must be a simple rule for the best move.
  slow: >-
    Try each thing as the next move, and let the other player answer in the best way.
  pattern: >-
    A thing that you take does not only bring you its value. It also keeps its value away from the other player.
  build: >-
    Add the two values of each thing. Sort the things from the largest sum to the smallest one. You take the first thing, the other collector takes the second one, and so on. Add your own value for the things that you take, and subtract the value of the other collector for the things that they take.
  corners: >-
    The lead can be negative. If two things have the same sum, it does not matter who takes which one. If the number of things is odd, you take one more.
complexity:
  time: O(n × log(n))
  space: O(n)
  why: Sorting takes the most time.
method:
  name: Worth to me plus worth to you
  spot:
    - Two players take items in turn
    - Each player has own values
    - The difference of the totals is the goal
  steps:
    - Add both values of each item.
    - Sort by this sum.
    - Take the items in turn from the top.
    - Subtract the other total from yours.
  why: >-
    Imagine that the other collector had all things at first. Then your lead would be minus the sum of all their values. Each thing that you take changes this. You win your own value, and they lose theirs, so your lead grows by the sum of both values. This means that your final lead is always a fixed number plus the sums of the things that you take. You want this total to be as large as possible, and the other collector wants it to be as small as possible. So now both of you see exactly the same value in each thing. In such a game, it is best for both to take the most valuable thing each time. If you left it there, you could always swap it with the thing you took, and you would not be worse off.
ways:
  - name: Try all moves
    time: O(2ⁿ × n)
    note: Keep the best lead for each set of things that are left. Good for testing with about 12 things.
  - name: Sort by the sum
    time: O(n × log(n))
    note: No search at all. The order is enough.
tips:
  - In a game about the difference of points, a move is worth what you gain plus what the other one loses.
  - Try to rewrite the goal as a fixed number plus something that depends only on your own choices.
  - Test a greedy rule against all orders of moves with few things.
twists:
  - change: Both have the same value for each thing.
    then: The sum is twice the value, so the order is the same as if you sort by the value.
  - change: Each player only wants to have as much as possible, and does not care about the lead.
    then: Then this is not a fight any more, and the rule can be wrong. Each player has to think about what the other one will really take.
  - change: You may take two things in your first turn.
    then: The same order is still right. Take the first two things, and after that go on in turn.
practice:
  name: Stone Game VI
  url: https://leetcode.com/problems/stone-game-vi/
bug:
  hints:
    - In the samples, the things have the same order for your value and for the sum.
    - Try two things. The first one is worth 5 to you and 1 to the other collector, and the second one is worth 4 to you and 9 to them. What is your best first move?
  broken: 'const order = mine.map((_, i) => i).sort((i, j) => mine[j] - mine[i])'
  fixed: 'const order = mine.map((_, i) => i).sort((i, j) => mine[j] + theirs[j] - mine[i] - theirs[i])'
  why: The broken line only looks at your own values. But sometimes it is more important to take something away from the other collector.
---
Two collectors sit at a table with `n` old things. They take turns, and in each turn, a collector takes one thing. They go on until the table is empty. You are one of them, and you begin.

Each collector has an own value for each thing. So the same old clock can be worth 7 to you and only 2 to the other collector. Both of you know all values.

At the end, each collector adds up the own values of the things that they took. Your lead is your total minus the total of the other collector. You want your lead to be as large as possible, and the other collector wants it to be as small as possible.

What is your lead at the end, if both of you play as well as possible?

## Input

The first line has `n`. The second line has the `n` values of the things for you. The third line has the `n` values for the other collector, in the same order.

## Output

Print your lead. It can be negative.

## Limits

- `1 ≤ n ≤ 200,000`
- all values are from `0` to `1,000,000`
