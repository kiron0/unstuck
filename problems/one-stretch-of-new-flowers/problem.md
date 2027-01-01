---
title: One stretch of new flowers
level: medium
topic: two-pointers
added: 2027-01-01T15:23:00+06:00
summary: Replace one connected stretch of a flower bed, so that each kind appears equally often. How short can it be?
time: 2
memory: 256
samples: 2
notes:
  - Each kind should appear twice. Kind 1 appears four times, so two of them have to go. The stretch 1, 1 at the places 2 and 3 is enough, and new flowers of kind 3 go there.
  - One of the two flowers must become kind 2.
hints:
  - You may plant anything in the stretch. So which flowers decide if it can work, those inside or those outside?
  - Only those outside. If some kind appears too often outside, nothing can help. If no kind does, the gaps can always be filled. So what exactly has to be true for a stretch?
  - Every kind may appear at most n / m times outside. If a stretch works, every longer one around it works too. So use a window, and make it shorter from the left as long as it still works.
quiz:
  options: [binary-search, prefix-sums, greedy]
  tell: >-
    The shortest connected stretch with a property is asked, and a longer stretch never loses the property. So let two ends move in one direction only.
thinking:
  limits: >-
    There are up to 200,000 flowers, so there are 20,000,000,000 stretches. But in a window, each end moves only to the right, and this makes about 400,000 moves. Each move may take only a few steps, even if there are many kinds.
  slow: >-
    Try each stretch, and count all kinds outside of it.
  pattern: >-
    Look at the outside and not at the inside. When the window grows, the counts outside can only fall, so the rule gets easier. And instead of checking all kinds each time, count how many kinds break the rule at the moment.
  build: >-
    At the beginning, the window is empty, and everything is outside. Count for each kind how often it appears, and count the kinds that are above the limit n / m. If there is none, the answer is 0. Otherwise, move the right end step by step, and take the flower out of its count. If a count falls to the limit, one broken kind less is left. While no kind is broken, save the length, and give the flower at the left end back to the outside.
  corners: >-
    The bed can already be right, and then no flower is replaced. Some kinds may not appear at all. With only one kind, everything is right from the start. The whole bed always works, so there is an answer in every case.
complexity:
  time: O(n + m)
  space: O(m)
  why: Each flower enters the window once and leaves it at most once. Each of these steps changes one count.
method:
  name: Count the rest outside of a window
  spot:
    - One connected stretch may be changed freely
    - The rest has to follow a rule
    - Longer stretches are never worse
  steps:
    - Write the rule for the part outside.
    - Count the kinds that break it.
    - Move the right end until nothing is broken.
    - Move the left end as long as it stays this way.
  why: >-
    Suppose every kind appears at most n / m times outside of the stretch. Then the missing flowers of all kinds together are n minus the number outside, and this is exactly the length of the stretch. So they fit in precisely. If some kind appears more often outside, it can never be right, because nothing outside changes. So the rule for the outside is exact. If a stretch works, a longer stretch around it works too, since the counts outside only get smaller. So for each right end, there is a last left end that works. This last left end never moves back when the right end moves on. The window finds it for each right end, and so it finds the shortest stretch of all.
ways:
  - name: Try all stretches
    time: O(n² + n × m)
    note: Good for testing.
  - name: Guess the length by halving
    time: O(n log n)
    note: If some length works, a larger one works too. For a fixed length, slide a window over the bed.
  - name: Window with a count of broken kinds
    time: O(n + m)
    note: It works even if there are 200,000 kinds.
  - name: Window for the kinds that are too many
    time: O(n + m)
    note: The same idea from the inside. The stretch must hold at least the surplus of each kind. This is the search for the shortest window with given letters.
tips:
  - If you may change one part freely, think about the part that you cannot change.
  - Do not check all kinds after each move. Keep a number that says how many of them are wrong.
  - Be exact about the moment when a kind changes from wrong to right. This is when the count reaches the limit, not when it falls below it.
twists:
  - change: The flowers that you replace do not have to be neighbours.
    then: This is much easier. Add up the surplus of all kinds that appear too often.
  - change: Each kind has its own wanted number, and together they are n.
    then: Use these numbers as limits. Nothing else changes.
  - change: The stretch may only be turned around or mixed, but no new flowers are planted.
    then: Then the counts never change, so it works only if the bed is right from the start.
practice:
  name: Replace the Substring for Balanced String
  url: https://leetcode.com/problems/replace-the-substring-for-balanced-string/
bug:
  hints:
    - In the samples, at least one flower has to be replaced.
    - Two kinds appear once each. How many flowers have to be replaced, and can the window ever be empty?
  broken: 'let shortest = n'
  fixed: 'let shortest = broken === 0 ? 0 : n'
  why: The loop saves a length only after it has moved the right end. So it never finds the empty stretch, and it must be checked before.
---
In a park, there is a long flower bed with `n` flowers in a row. There are `m` kinds of flowers with the numbers `1` to `m`. The gardener wants every kind to appear equally often, which is exactly `n / m` times.

To get there, the gardener digs up one connected stretch of the bed and plants new flowers in it. The same number of flowers must be planted, but each of them can be of any kind. All other flowers stay where they are.

How short can this stretch be?

## Input

The first line has `n` and `m`. The second line has `n` numbers, the kinds of the flowers from left to right.

## Output

Print the smallest length of the stretch. If the bed is already right, print `0`.

## Limits

- `1 ≤ m ≤ n ≤ 200,000`
- `n` is a multiple of `m`
