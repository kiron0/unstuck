---
title: Stepping stones
level: easy
topic: greedy
added: 2026-12-29T23:17:00+06:00
summary: From each stone in a river, you can jump only so far. How many jumps do you need to reach the last one?
time: 1
memory: 256
samples: 2
notes:
  - Jump from stone 1 to stone 2, and from there directly to stone 5.
  - From stone 1, you only get to stone 2. That one is slippery, and you cannot jump from it.
hints:
  - From the first stone, you can reach all stones up to a certain one. Which of them is the best for the next jump?
  - Forget the exact stones for a moment. After one jump, you can be anywhere in some first stretch. How far can you get with two jumps?
  - Walk along the stones once. Remember how far you can get with the jumps so far, and how far with one more. When you reach the end of the first number, you need one more jump.
quiz:
  options: [tries, matching, geometry]
  tell: >-
    The fewest steps are wanted, and to be able to reach farther is always better. So one number describes everything that matters.
thinking:
  limits: >-
    There are up to 200,000 stones, and each one can reach up to 200,000 others. So you cannot look at each possible jump.
  slow: >-
    For each stone, compute the fewest jumps by looking at all stones before it. This takes n × n steps.
  pattern: >-
    This is a search in waves. But each wave is a stretch without gaps, because if you can reach a stone, you can reach all stones before it. So a wave is described by its end alone.
  build: >-
    Keep the end of the current wave, and the farthest stone that you can reach from it. Go through the stones from left to right, and update the farthest one. When you stand on the end of the wave, you need another jump, and the farthest stone becomes the new end. If it is not farther than where you stand, there is no way to go on.
  corners: >-
    Do not count a jump on the last stone, because you are done there. With one stone, the answer is 0. A stone with 0 is only a problem if you cannot get past it.
complexity:
  time: O(n)
  space: O(1)
  why: Each stone is looked at once. Besides the stones themselves, you only keep three numbers.
method:
  name: Waves with one border
  spot:
    - The fewest steps along a line
    - If you can reach a place, you can also reach all places before it
    - Farther is never worse
  steps:
    - Keep the end of the places that you reach with the steps so far.
    - While you go through them, find the farthest next place.
    - At the end of the stretch, count a step and move the end.
    - Stop if the end does not move.
  why: >-
    Suppose that with j jumps you can reach exactly the stones up to E. Each way with one more jump starts from one of these stones, so it ends at the farthest place that any of them can reach, or before it. All stones up to there can be reached, too, because a shorter jump is always allowed. So after each round, the end is exactly right. The first round whose end is at or behind the last stone gives the fewest jumps.
ways:
  - name: Fewest jumps for each stone
    time: O(n²)
    note: Good for checking.
  - name: Search in waves with a queue
    time: O(n)
    note: Each stone enters the queue once if you remember the farthest one so far. More code for the same idea.
  - name: Waves with one border
    time: O(n)
    note: Only three numbers.
tips:
  - You do not have to know which stones are used. This is why the code is so short.
  - Test a case in which the last wave ends exactly at the last stone.
  - A jump to the stone with the largest number is not always right. What counts is place plus number.
twists:
  - change: Print the stones of one shortest way.
    then: Remember the stone that gave the farthest reach in each wave.
  - change: Each stone has a price, and you want the cheapest way.
    then: Farther is not always better now. Use a table of best prices and a queue or a heap for the smallest one in reach.
  - change: You can also jump back.
    then: You still never need it, because you can stop earlier in place of going back.
practice:
  name: Jump Game II
  url: https://leetcode.com/problems/jump-game-ii/
bug:
  hints:
    - In the samples, the last jump could go farther than the last stone, or there is no way.
    - A jump ends exactly on the last stone. Do you have to jump again from there?
  broken: 'for (let stone = 0; stone < n; stone++) {'
  fixed: 'for (let stone = 0; stone < n - 1; stone++) {'
  why: The broken line also handles the last stone. If a wave ends exactly there, it wants to jump once more, although you have already arrived.
---
`n` stones lie in a river, in one line. You stand on stone `1` and want to get to stone `n`.

For each stone, you know how far you can jump from it. A stone with the number `3` lets you jump to any of the next three stones. From a stone with the number `0`, you cannot jump at all, because it is too slippery.

What is the smallest number of jumps?

## Input

The first line has `n`. The second line has the numbers of the stones, from `1` to `n`.

## Output

Print the smallest number of jumps, or `-1` if you cannot reach stone `n`.

## Limits

- `1 ≤ n ≤ 200,000`
- each number is from `0` to `200,000`
