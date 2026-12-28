---
title: Pinball loops
level: medium
topic: shortest-paths
added: 2026-12-28T21:32:00+06:00
summary: Lanes between bumpers win or lose points. Find the best score, or notice that the ball can score forever.
time: 2
memory: 256
samples: 2
notes:
  - The way over bumpers 1, 3, 2 and 4 gives 4 + 3 - 1 = 6 points. The loop between 2 and 3 loses one point each round.
  - The loop over bumpers 2 and 3 wins 1 point each round, and the exit is still open afterwards.
hints:
  - You look for a best route, but some lanes lose points. Why can you not simply always continue from the best bumper?
  - A best route without loops uses at most `n - 1` lanes. So go through all lanes `n - 1` times, and improve the score of each bumper whenever you can.
  - If one more round still improves something, there is a loop that wins points. It only matters if the ball can still get to the exit from there. Remove all bumpers without a way to the exit first.
quiz:
  options: [dynamic-programming, greedy, graphs]
  tell: >-
    Routes have values that can be positive and negative, and loops are allowed. Repeated rounds over all lanes find the best values, and one extra round exposes a loop that never stops paying. That is Bellman-Ford.
thinking:
  limits: >-
    1,000 bumpers and 5,000 lanes. A product of the two is 5 million, which is very little. This is a hint that you may look at every lane once for each bumper.
  slow: >-
    Try all routes from the start. Even without loops there can be a huge number of them. With loops there is no end at all.
  pattern: >-
    Always taking the best bumper first needs lanes that never surprise you. Here a bad lane can lead to a great one. So give up on a clever order, and simply repeat all lanes until nothing changes.
  build: >-
    Walk backwards from the exit and mark every bumper that has a way to it. Keep only lanes that end at a marked bumper. Start with 0 points at bumper 1 and go through the lanes `n - 1` times. Then try once more. If any score still rises, the answer is `endless`.
  corners: >-
    A bumper that you have not reached has no score at all, not 0. A loop that wins points can lie in a dead end, and then it does not help. The best score can be negative.
complexity:
  time: O(n × m)
  space: O(n + m)
  why: There are n rounds, and each one looks at every lane.
method:
  name: Repeat all steps
  spot:
    - Values on the way can be negative
    - You ask whether something can grow forever
    - Places times lanes is small enough
  steps:
    - Give the start the value `0`, and mark all other places as not reached.
    - Go through all lanes `n - 1` times. If a lane gives a better value for its end, store it.
    - Go through them once more. If something still improves, there is a loop that pays.
    - 'Check that this loop matters: the start must reach it, and the goal must be reachable from it.'
  why: >-
    After `r` rounds, every place knows a value at least as good as the best way with up to `r` lanes. A way without a loop has at most `n - 1` lanes. So if no loop pays, nothing can improve after that. And if a loop pays, some lane on it can always improve, because all of them quiet at once would mean that the loop wins nothing.
ways:
  - name: Try every way
    time: exponential
    note: Only for tiny tables.
  - name: Dijkstra
    time: wrong here
    note: A later lane can improve a place that was already settled.
  - name: All lanes, again and again
    time: O(n × m)
    note: Right for all numbers, and it finds the loops.
tips:
  - Stop early when a round changes nothing. Most inputs are finished after a few rounds.
  - Never continue from a place that was not reached. Minus infinity plus a few points must stay minus infinity.
  - Remove useless places before you start. It is simpler than following a loop afterwards.
twists:
  - change: You need the loop itself
    then: Store the place before each one. Go back `n` steps from the last improvement, and you are on the loop.
  - change: At most `k` lanes
    then: Run `k` rounds, and read only from the values of the round before.
  - change: Exchange rates that are multiplied
    then: Take logarithms, and the products become sums.
practice:
  name: Score Attack
  url: https://atcoder.jp/contests/abc061/tasks/abc061_d
bug:
  hints:
    - What if the ball falls into a corner where it can score forever, but from which there is no way out?
    - Which lanes may the final check look at?
  broken: const useful = lanes
  fixed: const useful = lanes.filter(([, b]) => leads[b])
  why: The broken line also keeps lanes into dead ends. A loop there wins points forever, but the ball never gets to the exit, so the score does not count.
---
A pinball table has `n` bumpers, and lanes that lead from one bumper to another in one direction. Rolling through a lane adds points to your score. The points can be negative.

The ball starts at bumper `1` with `0` points. When it gets to bumper `n`, it leaves the table and the game ends. The ball can use a lane as often as you like. Find the highest score at the end of the game.

## Input

The first line has `n` and `m`. Each of the next `m` lines has `a`, `b` and `p`: a lane from bumper `a` to bumper `b` adds `p` points.

## Output

Print the highest score, or `endless` if there is no highest score.

## Limits

- `2 ≤ n ≤ 1,000`
- `1 ≤ m ≤ 5,000`
- `p` is between `-1,000,000` and `1,000,000`
- No lane starts at bumper `n`, and there is always a way from `1` to `n`
