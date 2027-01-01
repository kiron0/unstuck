---
title: Frames for the pictures
level: medium
topic: matching
added: 2027-01-01T14:23:00+06:00
summary: A picture fits into a frame that is at least as wide and as high. How many pictures can get a frame?
time: 3
memory: 256
samples: 2
notes:
  - The picture 5 by 2 goes into the frame 6 by 4, and the picture 3 by 3 into the frame 3 by 5. The picture 8 by 1 is too wide for every frame.
  - The frame is wide enough, but not high enough.
hints:
  - If only the width mattered, how would you hand out the frames? Which picture would you look at first?
  - Look at the widest picture first. All frames that are wide enough for it are also wide enough for every later picture. So from now on, only the height matters for these frames. Which of them should the picture get?
  - Give it the lowest frame that is still high enough. The higher ones are more useful for the others. Keep the heights of the free frames in an order in which you can find this one quickly.
quiz:
  options: [greedy, network-flow, heaps]
  tell: >-
    Things from two groups form pairs, each can be used once, and as many pairs as possible are asked. Here, the rule for a pair is so simple that no search is needed.
thinking:
  limits: >-
    There are up to 100,000 pictures and 100,000 frames, so there can be 10,000,000,000 pairs that fit. The usual search for a largest pairing would be far too slow. Sorting and a fast search for each picture are enough.
  slow: >-
    Write down for each picture all the frames that fit. Then look for a largest pairing with chains of exchanges.
  pattern: >-
    The two numbers can be handled one after another. If the pictures come from wide to narrow, a frame that was once wide enough stays wide enough. So the width disappears from the question.
  build: >-
    Sort pictures and frames from wide to narrow. For each picture, add the heights of all frames that are at least as wide. Then take the smallest height that is at least the height of the picture, remove it, and count one pair. If there is none, this picture stays without a frame. To find this height, use a sorted set, or a Fenwick tree over the sorted heights.
  corners: >-
    The same size fits too, so a frame may be exactly as wide or as high as the picture. Several frames can have the same height, and each of them is one frame. If a picture gets no frame, no frame is used up.
complexity:
  time: O((n + m) × log (n + m))
  space: O(n + m)
  why: Sorting takes this time. Each frame is added once and removed at most once, and each picture needs one search.
method:
  name: Sort one number away, take the tightest fit
  spot:
    - Pairs need two numbers to be large enough
    - Each thing can be used once
    - As many pairs as possible are asked
  steps:
    - Sort by the first number, from large to small.
    - Open everything that is large enough in this number.
    - Choose the smallest one that is enough in the second number.
    - Remove it, and go on.
  why: >-
    Look at the widest picture that is left. Some open frames are high enough, and every open frame is wide enough for all later pictures. Take a best plan. If this picture has no frame in the plan, but one would be free or used by somebody else, give it the lowest fitting frame. At most one other picture loses its frame, so the plan is as good as before. If the picture has a higher frame in the plan, exchange it with the lowest fitting one. The picture that had the lower frame gets the higher one. It is high enough, since it is higher, and wide enough, since all open frames are. So there is always a best plan that makes this choice, and the same holds for the next picture.
ways:
  - name: Chains of exchanges
    time: O(n × pairs)
    note: The usual method for pairs in two groups. It works for any rule, but only for some hundred things. Good for testing.
  - name: Look through all open frames
    time: O(n × m)
    note: The right choice, but found with a slow search.
  - name: Sorted set
    time: O((n + m) × log (n + m))
    note: Many languages have a set that finds the next larger value.
  - name: From the side of the frames
    time: O((n + m) × log (n + m))
    note: Take the frames from narrow to wide, open all pictures that are narrow enough, and give each frame the highest picture that fits.
tips:
  - With two conditions, sort by one of them. Then only the other one is left.
  - Take the choice that wastes the least. Here it is the lowest frame that is enough.
  - Python has no sorted set, but inserting into a sorted list with bisect is fast enough for 100,000 items.
twists:
  - change: Pictures may be turned by 90 degrees.
    then: Turn every picture and every frame so that the width is the larger number. Then the same method works.
  - change: Each picture has a value, and the total value should be as large as possible.
    then: Look at the pictures from the most valuable one, and keep it if all kept pictures can still get frames at the same time. This needs chains of exchanges again.
  - change: The pictures also have a depth, as a third number.
    then: One sort cannot remove two numbers. Then a real search for a largest pairing is needed.
practice:
  name: 2D Plane 2N Points
  url: https://atcoder.jp/contests/abc091/tasks/arc092_a
bug:
  hints:
    - In the samples, it does not matter which fitting frame a picture gets.
    - There are pictures with 5 by 1 and 4 by 5, and frames with 6 by 2 and 6 by 6. Which frame should the first picture get?
  broken: 'const found = nth(open)'
  fixed: 'const found = nth(lower + 1)'
  why: The broken line always takes the highest free frame. A low picture wastes it, and later a high picture finds nothing.
---
A small museum has `n` pictures and `m` empty frames. Each of them has a width and a height.

A picture fits into a frame if the frame is at least as wide and at least as high as the picture. The space around it is filled with paper. Pictures and frames cannot be turned, because they already have hooks at the top. Each frame can hold only one picture.

How many pictures can be framed at the same time?

## Input

The first line has `n` and `m`. Each of the next `n` lines has the width and the height of a picture. Each of the next `m` lines has the width and the height of a frame.

## Output

Print the largest number of pictures that can get a frame.

## Limits

- `1 ≤ n, m ≤ 100,000`
- all widths and heights are from `1` to `1,000,000,000`
