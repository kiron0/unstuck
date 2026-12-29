---
title: Few inks
level: medium
topic: two-pointers
added: 2026-12-29T03:15:00+06:00
summary: A printer has only a few inks. Count the photos of a colourful street that it can print.
time: 2
memory: 256
samples: 2
notes:
  - There are 15 photos. Only two of them show all three colours, and those are the photo of houses 1 to 4 and the photo of the whole street.
  - One ink is enough for every photo, because all houses look the same. There are 3 + 2 + 1 photos.
hints:
  - Fix the last house of a photo. If a photo that starts at some house works, what about the shorter photos that start later?
  - So for each last house, there is a first start that works, and every start behind it works as well. How does this first start move when the last house moves on?
  - It never moves back. Keep a count for each colour inside the current stretch. While there are too many colours, remove houses on the left. Then add the length of the stretch to the answer.
quiz:
  options: [heaps, prefix-sums, stacks]
  tell: >-
    You count stretches, and a stretch that works stays good when you make it shorter. So the first good start only moves to the right, and two ends cover everything in one pass.
thinking:
  limits: >-
    200,000 houses have 20 billion photos. You cannot look at each of them, so you have to count many at once.
  slow: >-
    Start at each house and extend the photo until there are too many colours. If the inks are enough for everything, this looks at every photo.
  pattern: >-
    A shorter photo never shows more colours. So for each last house, the good starts form one block that ends at the house itself. The size of this block is the number of good photos with this last house. And if a start fails for one house, it fails for all later ones too.
  build: >-
    Move the right end house by house, and count each colour in a map. While the map holds more than `k` colours, lower the count of the house at the left end and move on. A colour whose count drops to zero leaves the map. Then all starts from the left end to the right end work, so add their number.
  corners: >-
    One new house can force several houses out, so the removal must be a loop. A colour leaves the map only when its last house is gone. The answer can be about 20 billion, which does not fit into 32 bits.
complexity:
  time: O(n)
  space: O(k)
  why: Each house enters the stretch once and leaves it at most once. The map never holds more than k + 1 colours.
method:
  name: Count all good starts at once
  spot:
    - You count stretches, not only the longest one
    - A shorter stretch is never worse
    - The rule is a limit, like at most k
  steps:
    - Move the right end one step and add the new item.
    - While the rule is broken, remove items on the left.
    - Add the length of the stretch. It is the number of good stretches that end here.
  why: >-
    Every stretch has exactly one last item, so nothing is counted twice. After the loop, the left end is the first start that works, because the loop stopped as soon as the rule was fine, and every earlier start was removed for a good reason. All later starts give shorter stretches, so they work too. That makes right minus left plus one.
ways:
  - name: Every start, until it fails
    time: O(n²)
    note: Fine up to about 20,000 houses.
  - name: Binary search for the first start
    time: O(n log n) and more
    note: Needs a structure that counts different values in a range. Too much work here.
  - name: Two ends that move
    time: O(n)
    note: One map and one loop.
tips:
  - For exactly k colours, count at most k, and subtract at most k minus one. Exactly is hard to count directly.
  - Before you use two ends, check that a good stretch stays good when it gets shorter.
  - Delete a key when its count is zero. Then the size of the map is the number of colours.
twists:
  - change: Count the photos with exactly `k` colours
    then: Run the same code twice, for `k` and for `k - 1`, and subtract.
  - change: Find the longest photo
    then: Keep the largest length in place of the sum.
  - change: Count the photos with at least `k` colours
    then: Take the number of all photos, and subtract those with at most `k - 1` colours.
practice:
  name: Subarrays with K Different Integers
  url: https://leetcode.com/problems/subarrays-with-k-different-integers/
bug:
  hints:
    - In the samples, it is always enough to remove one house. Try the street 1 2 1 3 with two inks.
    - After one house is removed on the left, are there really fewer colours?
  broken: 'if (count.size > k) {'
  fixed: 'while (count.size > k) {'
  why: The house on the left may have the same colour as another house in the stretch. Then nothing changes, and more houses must go. The broken line removes only one.
---
`n` houses stand in a row along a street, and each house has a colour. A photographer sells photos of the street. A photo shows one or more houses that stand next to each other.

The printer has room for only `k` inks, and every colour needs its own ink. So a photo can be printed only if its houses have at most `k` different colours.

Count the photos that can be printed. Two photos are different if they start or end at different houses.

## Input

The first line has `n` and `k`. The second line has the colour of each house, as a number.

## Output

Print the number of photos that can be printed.

## Limits

- `1 ≤ k ≤ n ≤ 200,000`
- Every colour is a number between `1` and `1,000,000,000`
