---
title: Clear the row of tiles
level: hard
topic: dynamic-programming
added: 2026-12-31T11:20:00+06:00
summary: Tap a group of equal tiles, and it vanishes for its size squared in points. Find the best order of taps.
time: 2
memory: 512
samples: 2
notes:
  - Tap the 8 8 for 4 points and the first 3 for 1 point. Now the two 5 are together and give 4 points. The last 3 gives 1 more.
  - No two tiles are equal, so each one gives 1 point.
hints:
  - Big groups are worth much more than small ones. So before you tap a tile, you may want to clear what is between it and other equal tiles. What do you have to know about a stretch to find its best result?
  - Not only the stretch itself. Perhaps some equal tiles from outside are waiting to join its first tile. How can you describe them with a single number?
  - Let best(l, r, k) be the most points for the tiles l to r, if k more tiles like tile l are stuck to its left side. Either tap this group now, or clear everything up to the next equal tile first, so that the group grows.
quiz:
  options: [stacks, greedy, backtracking]
  tell: >-
    The order of the moves changes what is next to each other. So you decide what happens to the first tile, and the rest splits into stretches that do not disturb each other.
thinking:
  limits: >-
    There are at most 100 tiles, so an algorithm with four loops is possible. The number of orders is gigantic, but the number of different stretches with a small extra number is only about 170,000.
  slow: >-
    Try every group as the next tap, and remember the best result for each row that you have already seen. This works for about 15 tiles.
  pattern: >-
    With only the two ends of a stretch, you cannot say how many points it is worth, because tiles from outside may join later. But all that matters about these is how many there are. One more number in the state repairs it.
  build: >-
    Compute best(l, r, k) and remember each result. The first choice is to tap tile l together with the k waiting ones. This gives (k + 1) squared, plus best(l + 1, r, 0). The other choices are the tiles m after l with the same number. Clear everything between l and m first, which gives best(l + 1, m - 1, 0). Then tile l and the k others wait at m, which gives best(m, r, k + 1). Take the largest of all these. The answer is best for the whole row with k = 0.
  corners: >-
    An empty stretch gives 0 points. Two equal tiles next to each other are also joined in this way, with an empty stretch between them. The waiting tiles always have to be passed on together with tile l, and none may be lost. If all tiles are equal, the answer is n squared.
complexity:
  time: O(n⁴)
  space: O(n³)
  why: There are about n³ / 6 states, and each one looks at up to n partners. In practice, it is much less, because only equal tiles are partners.
method:
  name: Stretches with something waiting outside
  spot:
    - Removing items brings others together
    - The value depends on the size of a joined group
    - A plain stretch does not tell you enough
  steps:
    - Decide about the first item.
    - Add the number of waiting equal items to the state.
    - Close the group, or clear the way to the next equal one.
    - Remember every result.
  why: >-
    Look at the best order for some state. In the end, tile l vanishes together with the k waiting ones and perhaps with more equal tiles from the stretch. If there are none, you can do this tap first, because it does not help or disturb the rest. Otherwise, let m be the next tile in its group. All tiles between l and m must vanish before, and they cannot join anything outside, because l and m stay there until then. So this part is an independent stretch with nothing waiting. After that, k + 1 tiles wait at m. So each case is one of the choices, and all of them can really be played.
ways:
  - name: Try all taps on the row
    time: exponential
    note: Remember rows that were already seen. Good for testing.
  - name: Three numbers with memory
    time: O(n⁴)
    note: A function that calls itself computes only the states that are really needed.
  - name: Groups first, then three numbers
    time: O(g³ × n)
    note: Join equal neighbours at the beginning. With g groups, there is less to compute. This is fine, because splitting a group never helps.
tips:
  - If a table over stretches gives wrong results, ask what the outside could still do to the stretch. This is what is missing in the state.
  - Decide about one fixed item, such as the first one. Then no order is counted twice, and the cases are easy to list.
  - A greedy rule like "largest group first" fails here. Look for a small counterexample before you trust such a rule.
twists:
  - change: A group gives points only if it has at least three tiles.
    then: Keep the same state, but a group of one or two can only be used if it has grown. You may need tiles that stay.
  - change: You can also insert tiles, and you want the fewest insertions to clear everything.
    then: The state is the same. The waiting number is limited by the size that makes a group vanish.
  - change: Each group gives 1 point, and you want as few taps as possible.
    then: The size does not matter any more, so two numbers are enough. This is known as the strange printer.
practice:
  name: Remove Boxes
  url: https://leetcode.com/problems/remove-boxes/
bug:
  hints:
    - In the samples, no group ever has more than two tiles.
    - Three equal tiles stand apart. The first one joins the second one. How many are waiting when they reach the third one?
  broken: 'result = Math.max(result, best(first + 1, next - 1, 0) + best(next, last, 1))'
  fixed: 'result = Math.max(result, best(first + 1, next - 1, 0) + best(next, last, waiting + 1))'
  why: All tiles that already wait must go along to the next equal tile. The broken line passes on only the last one, so groups of three or more are too cheap.
---
An old arcade machine shows a row of `n` tiles, and each tile has a number.

You can tap a tile. Then this tile vanishes together with all equal tiles that are connected to it, so the whole group of equal neighbours is gone. The tiles on the right move to the left and close the gap. By this, equal tiles can come together and form a larger group.

A group of `s` tiles gives `s × s` points. The game is over when all tiles are gone. How many points can you get at most?

## Input

The first line has `n`. The second line has the numbers on the `n` tiles from left to right.

## Output

Print the largest possible number of points.

## Limits

- `1 ≤ n ≤ 100`
- each tile has a number from `1` to `100`
