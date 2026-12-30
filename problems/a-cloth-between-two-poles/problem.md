---
title: A cloth between two poles
level: easy
topic: two-pointers
added: 2026-12-30T05:20:00+06:00
summary: You hang a cloth between two poles on the beach, straight at the top. How large can it be?
time: 1
memory: 256
samples: 2
notes:
  - The first and the fifth pole are 4 metres apart, and the smaller one is 4 metres high. The cloth has 16 square metres.
  - The two outer poles are far apart, but they are low and give only 3 square metres. The two in the middle give 5.
hints:
  - Begin with the two outer poles. They are as far apart as possible. What must be true for any better pair?
  - Every other pair is closer together, so it must be higher. Which of the two poles stops the cloth from being higher?
  - The lower one does. With this pole, no other partner can be better, so you never need it again. Go on with its neighbour.
quiz:
  options: [heaps, number-theory, tries]
  tell: >-
    You look for the best pair in a row, and the distance matters. If you start at both ends, each step can rule out a pole for good.
thinking:
  limits: >-
    There are up to 200,000 poles, so there are 20 billion pairs.
  slow: >-
    Try all pairs, compute the area of each one, and keep the largest.
  pattern: >-
    The area is the distance times the lower height. From the outer pair inwards, the distance only shrinks. So one of the two poles can be dropped after each look.
  build: >-
    Put one finger on the first pole and one on the last. Compute the area and keep it if it is the largest so far. Then move the finger at the lower pole one step inwards. Repeat this until the fingers meet.
  corners: >-
    If both poles are equally high, it does not matter which finger you move. The poles between the two do not matter at all, because the cloth hangs in front of them. The area can be about 200 trillion, so C++ needs 64-bit numbers.
complexity:
  time: O(n)
  space: O(n)
  why: Each step moves one finger, and they meet after n - 1 steps. The poles themselves are all that you store.
method:
  name: Drop the weaker end
  spot:
    - The best pair in a row is wanted
    - The value grows with the distance
    - The weaker one of the two sets the limit
  steps:
    - Start with the widest pair.
    - Compute its value.
    - Drop the weaker of the two ends.
    - Repeat until one item is left.
  why: >-
    Suppose that the left pole is the lower one, with height h, and the distance is w. Every other pole that is still open is closer to it than w. A cloth at the left pole can never hang higher than h. So each other cloth with this pole is smaller than w × h, and we have already seen this value. So the pole can be dropped, and no better pair is lost. The same holds for the right pole. When the fingers meet, each pair was either looked at, or it is not better than one that was.
ways:
  - name: Try all pairs
    time: O(n²)
    note: Good for a few thousand poles.
  - name: From high to low
    time: O(n log n)
    note: Sort the poles by height. Keep the leftmost and the rightmost one among those that you have seen. Each new pole is the lowest, so take the farther one of the two.
  - name: Drop the weaker end
    time: O(n)
    note: No sorting and hardly any code. The hard part is to see why it works.
tips:
  - Do not look at the neighbours to decide which finger to move. Only the two current poles count.
  - For each problem with two fingers, say in one sentence why the dropped item is never needed again. If you cannot, the method may be wrong.
  - Do not mix this up with the task about rain between walls. There, the walls in the middle do matter.
twists:
  - change: The cloth may hang at a slant, from the top of one pole to the top of the other.
    then: Then the height is the average of both. The lower pole is no longer the only limit, and you need another method.
  - change: The poles do not have the same distance from each other.
    then: Use their real places for the distance. The proof stays the same.
  - change: No pole between the two may be higher than the cloth.
    then: Then the poles in the middle count, and you need the next higher pole on each side. A stack finds it.
practice:
  name: Container With Most Water
  url: https://leetcode.com/problems/container-with-most-water/
bug:
  hints:
    - The program looks at the next poles to decide where to go. In the samples, this leads to the right pair.
    - A very high pole stands at the left end, and its neighbour is quite high too. Which finger moves first?
  broken: 'if (poles[left + 1] > poles[right - 1]) left++'
  fixed: 'if (poles[left] < poles[right]) left++'
  why: The broken line goes to the side with the higher neighbour. So it may leave a high pole that is still needed for the best cloth.
---
On the beach, there are `n` poles in a row. The distance between two neighbours is always one metre. The poles have different heights.

You want to hang up a large cloth to get some shade. You choose two poles and tie the upper corners of the cloth to them, both at the same height. The cloth hangs straight down to the sand and is exactly as wide as the distance between the two poles. If there are other poles in between, the cloth simply hangs in front of them.

What is the largest possible area of the cloth?

## Input

The first line has `n`. The second line has the heights of the poles in metres, from left to right.

## Output

Print the largest area in square metres.

## Limits

- `2 ≤ n ≤ 200,000`
- each pole is from `1` to `1,000,000,000` metres high
