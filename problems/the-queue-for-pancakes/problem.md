---
title: The queue for pancakes
level: easy
topic: queues
added: 2026-12-31T16:20:00+06:00
summary: You get one pancake at a time and then go to the back of the queue. When do you hold your last one?
time: 2
memory: 256
samples: 2
notes:
  - The order at the stove is 1, 2, 3, 4, then 1, 2, 4, and then 2 gets the third and last pancake in minute 8.
  - The order is 1, 2, 3, 1, 3. You are done after minute 5, although the first person still wants three more.
hints:
  - Play the example on paper. How often is each person at the stove before you are done?
  - You are done after your last round. A person in front of you takes part in all of your rounds, but no more often than they want pancakes. What is different for the people behind you?
  - They miss your last round. So a person in front of you gets the smaller one of two numbers, their wish and yours. For a person behind you, take their wish and yours minus 1.
quiz:
  options: [stacks, heaps, linked-lists]
  tell: >-
    People come to the front in order and go to the back again. But the numbers are so large that you count the turns of each person and do not play them.
thinking:
  limits: >-
    There are up to 200,000 people, and each one can want up to 1,000,000,000 pancakes. So the last minute can be about 200,000,000,000,000, and playing the queue minute by minute is hopeless. One walk along the queue is fine.
  slow: >-
    Keep the people in a queue and play every minute. This is right, and it works as long as all pancakes together are only a few million.
  pattern: >-
    The queue goes round and round in the same order. So all you need is how many turns each person has before you are done, and this depends only on their wish, your wish and the side on which they stand.
  build: >-
    Let w be your number of pancakes. For each person up to and including you, add the smaller one of their wish and w. For each person behind you, add the smaller one of their wish and w - 1. The sum is the answer.
  corners: >-
    You count too, with your full wish. People behind you never get a turn in your last round, so if you want only one pancake, nobody behind you counts at all. The answer needs more than 32 bits.
complexity:
  time: O(n)
  space: O(n)
  why: Each person adds one number to the sum. The list of wishes is the only memory.
method:
  name: Count turns, do not play them
  spot:
    - A queue in which people go to the back again
    - Numbers that are far too large to play
    - Only one moment in time is asked for
  steps:
    - Find the round in which it ends.
    - Count the turns of each person until then.
    - Treat those before and behind the end apart.
    - Add everything up.
  why: >-
    The people always keep their order, so the game runs in rounds. In each round, everyone who still wants something has exactly one turn, in the order of the queue. You have your last turn in round w. Up to this moment, each person in front of you had a turn in each of the rounds from 1 to w in which they still wanted a pancake. That is the smaller one of their wish and w. A person behind you has not had a turn in round w yet, so only w - 1 rounds count. Each minute belongs to exactly one turn, so the sum is the minute that you want.
ways:
  - name: Play with a queue
    time: O(total)
    note: One step for each pancake. Good for testing with small numbers.
  - name: Play round by round
    time: O(n × w)
    note: Go along the list again and again. This is a bit faster, but still far too slow here.
  - name: Count the turns
    time: O(n)
    note: One sum and nothing to play.
tips:
  - If a process repeats, ask how often each part happens before the end. This often turns a long game into a sum.
  - Check the last round on its own. Most mistakes of this kind are off by one there.
  - Test with yourself at the front and at the back of the queue. The answers show at once if the two sides are treated in the right way.
twists:
  - change: You want to know for each person when they are done.
    then: Sort the wishes. For each person, the ones with smaller wishes count in full, and the others count with full rounds. A Fenwick tree counts those in front in the last round.
  - change: Each person gets up to five pancakes in one turn.
    then: Divide each wish by 5 and round up to get the number of turns. In the last turn, you may have to wait less.
  - change: New people come to the back of the queue while you wait.
    then: Work out in which round each of them arrives, and count only the rounds after that.
practice:
  name: Time Needed to Buy Tickets
  url: https://leetcode.com/problems/time-needed-to-buy-tickets/
bug:
  hints:
    - In the samples, the people behind you want fewer pancakes than you do.
    - You are first in the queue and want one pancake. The person behind you wants five. When are you done?
  broken: 'total += Math.min(wishes[i], wishes[k - 1])'
  fixed: 'total += Math.min(wishes[i], i < k ? wishes[k - 1] : wishes[k - 1] - 1)'
  why: The people behind you do not get a turn in your last round, because you are done before that. The broken line counts one turn too many for each of them who still wants something.
---
At a street party, one person makes pancakes, and `n` people are waiting in a queue. Each of them knows how many pancakes they want.

One pancake takes one minute. It goes to the person at the front. If this person wants more, they go to the back of the queue at once and wait for the next one. Otherwise they leave.

You are at place `k` in the queue at the start. After how many minutes do you get your last pancake?

## Input

The first line has `n` and `k`. The second line has `n` numbers, the number of pancakes that each person wants, from the front to the back of the queue. The number at place `k` is yours.

## Output

Print the number of minutes until you get your last pancake.

## Limits

- `1 ≤ k ≤ n ≤ 200,000`
- each person wants from `1` to `1,000,000,000` pancakes
