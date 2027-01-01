---
title: A sledge on three tracks
level: medium
topic: dynamic-programming
added: 2027-01-01T23:12:00+06:00
summary: Rocks lie on a slope with three tracks. How often must you lift the sledge to another track at least?
time: 1
memory: 256
samples: 2
notes:
  - Lift the sledge from track 2 to track 1 at the start. Slide past the rocks at the places 1 and 2. At place 2, lift the sledge back to track 2, and slide to place 3.
  - The rocks are on the tracks 1 and 3. So you can stay on track 2 all the time.
hints:
  - At each place, there are only three tracks. What is the one number that you need to know about each of them?
  - Suppose you know the fewest lifts for each track at one place. What happens to these numbers when you slide to the next place, where one track is blocked?
  - After sliding, you may lift the sledge. For a free track, the new number is the smaller one of its own number and the best number of all tracks plus 1. Which track gets no number at all?
quiz:
  options: [greedy, shortest-paths, two-pointers]
  tell: >-
    You move along a line, and at each place there are only three possible positions. The best number for each position follows from the place before.
thinking:
  limits: >-
    The slope has up to 500,000 places. With three choices at each place, there are far too many ways. But three numbers for each place are enough.
  slow: >-
    Try all tracks for each place, count the lifts, and keep the smallest number.
  pattern: >-
    The rest of the way depends only on the place and the track. How you got there does not matter, only how many lifts it took.
  build: >-
    At the start, track 2 has 0 lifts, and the other ones have 1. For each place, set the number of the blocked track to infinity. Then find the smallest of the three numbers. Each free track gets this number plus 1, if that is better than its own number. At the end, print the smallest number.
  corners: >-
    The blocked track must not get a number again at the same place, because you cannot lift the sledge onto a rock. A lift from track 1 to track 3 counts once, even if there is a rock on track 2. There is always a way, because each place has at most one rock.
complexity:
  time: O(n)
  space: O(1)
  why: Each place needs a few steps for its three tracks.
method:
  name: One best number for each position
  spot:
    - You move along a line
    - There are only a few positions
    - Changing the position has a cost
  steps:
    - Keep the best cost for each position.
    - Remove the positions that are blocked.
    - Let each free position take the best one plus the cost of a change.
    - Go to the next place.
  why: >-
    Suppose the three numbers are right for one place. To be on a track at the next place, you either slide there on the same track, or you slide on another free track and lift the sledge then. More than one lift at the same place is never useful. Sliding keeps the number, and a blocked track is out. The best place to come from with a lift is the track with the smallest number. So the new numbers are the smallest possible ones too, and this goes on to the last place.
ways:
  - name: Try all tracks at each place
    time: O(3ⁿ)
    note: For about ten places. Good for testing.
  - name: Three numbers for each place
    time: O(n)
    note: Simple, and it also works for more tracks and other costs.
  - name: Always take the track that is free for longest
    time: O(n)
    note: Lift only when a rock is right ahead, and then choose the track whose next rock is farthest away. This works here because each lift costs the same.
tips:
  - Write down in one sentence what each number means. Here it is "the fewest lifts to be on this track at this place".
  - Use infinity for positions that are impossible. Then no extra cases are needed.
  - Do things in the right order. First slide, then remove the blocked track, then lift.
twists:
  - change: There are w tracks.
    then: The same three steps work, and they take O(w) for each place.
  - change: A lift costs as much as the number of tracks that you cross.
    then: For each place, go once from left to right and once from right to left. Each track can take the number of its neighbour plus 1.
  - change: The sledge may slide over a rock for a cost of 5.
    then: Add 5 to the number of this track in place of infinity.
practice:
  name: Minimum Sideway Jumps
  url: https://leetcode.com/problems/minimum-sideway-jumps/
bug:
  hints:
    - In the samples, it makes no difference if a track with a rock gets a number.
    - Try three places with rocks on track 1, then 2, then 3. Where can you stand at place 1, and what does the broken code think?
  broken: 'lifts = lifts.map((count) => Math.min(count, best + 1))'
  fixed: 'lifts = lifts.map((count, track) => (track + 1 === rock ? count : Math.min(count, best + 1)))'
  why: The track with the rock must stay impossible at this place. The broken line lets you put the sledge on the rock.
---
A slope has three tracks next to each other, with the numbers 1, 2 and 3. Along the slope there are the places `0` to `n`. You start with a sledge at place `0` on track 2. At each place after that, there may be a rock on one of the tracks.

You can slide from a place to the next one on the same track, if there is no rock at the next place on this track. At each place, you can also lift the sledge to any other track at the same place, if there is no rock. This is one lift, no matter how far apart the tracks are.

You want to reach place `n` on any track. What is the smallest number of lifts?

## Input

The first line has `n`. The second line has `n` numbers for the places `1` to `n`. Each one is the track with the rock, or `0` if there is no rock.

## Output

Print the smallest number of lifts.

## Limits

- `1 ≤ n ≤ 500,000`
- each number is from `0` to `3`
