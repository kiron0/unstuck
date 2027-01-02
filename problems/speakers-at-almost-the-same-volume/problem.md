---
title: Speakers at almost the same volume
level: hard
topic: heaps
added: 2027-01-02T07:10:00+06:00
summary: Even volumes can be halved, and odd ones can be doubled. How close can all speakers get to each other?
time: 2
memory: 256
samples: 2
notes:
  - Halve 8 once. Then the volumes are 3, 4 and 5, and the difference between the loudest and the quietest speaker is 2.
  - Halve 16 four times. Then both speakers have the volume 1.
hints:
  - How often can an odd volume be doubled? What can you do with the result? And what happens to an even volume if you halve it again and again?
  - Each speaker has only a short list of possible volumes. Doubling is at most the first step. Can you bring all speakers to the top of their lists first, so that only halving is left?
  - Now every speaker can only get quieter. Which speaker must you change to make the difference smaller? And when is there nothing more to do?
quiz:
  options: [greedy, binary-search, two-pointers]
  tell: >-
    In each step, the largest value is changed and comes back smaller. A structure that always shows the largest value does this quickly.
thinking:
  limits: >-
    There are up to 50,000 speakers, and a volume can be halved up to 29 times. This gives at most about 1,500,000 steps, so each step must be fast.
  slow: >-
    Write down all possible volumes for each speaker, and try every choice.
  pattern: >-
    If all speakers start at their loudest volume, only one direction is left. Then only a change of the loudest speaker can help.
  build: >-
    Double each odd volume. Put all volumes into a heap with the largest one on top, and remember the smallest volume. Repeat this. Compare the difference between the top and the smallest volume with the best one so far. If the top is odd, stop, because it cannot be halved. Otherwise, halve it, update the smallest volume, and put it back into the heap.
  corners: >-
    An odd volume becomes even by doubling, and halving brings it back, so nothing is lost by doubling first. If the largest volume is odd, this speaker cannot get quieter any more, so no later step can help. Equal volumes are no problem.
complexity:
  time: O(n × log(v) × log(n))
  space: O(n)
  why: Each of the n speakers is halved at most log(v) times, and each step costs log(n) in the heap.
method:
  name: One direction first, then always the largest
  spot:
    - Each value has a short list of options
    - The gap between largest and smallest counts
    - One kind of step can be done at the beginning
  steps:
    - Move all values to their largest option.
    - Keep them in a heap.
    - Lower the largest one and note the gap.
    - Stop when the largest one is stuck.
  why: >-
    After doubling the odd volumes, each speaker is at the top of its list, and every other volume on the list is reached by halving. Let us look at a best choice. We claim that no speaker ever goes below its volume in this choice before the best gap was seen. Suppose that no speaker is below its best volume yet. If some speaker is still above it, and the top speaker is at its best volume, then the largest volume now is not larger than in the best choice. The smallest volume is not smaller than in the best choice either. So the gap now is at least as good, and it has been noted. Otherwise, the top speaker is above its best volume, and halving it does not go below. So we move on until all speakers are at their best volumes or until an equal gap was noted before. If the top is odd, it is at the end of its list, so the largest volume cannot get smaller, and all other steps only lower the smallest one.
ways:
  - name: Try every choice
    time: far too much
    note: Fine for a few speakers with small volumes. Good for testing.
  - name: All options in one sorted list
    time: O(n × log(v) × log(n))
    note: Write all possible volumes with their speaker into one list, and find the shortest window that has every speaker. This is also fine, but it needs more memory.
  - name: Heap with the largest volume
    time: O(n × log(v) × log(n))
    note: Only one volume for each speaker is stored.
tips:
  - If there are two kinds of steps, see if one of them can be finished at the beginning.
  - To make the gap between largest and smallest smaller, when all values can only fall, the largest one must change.
  - The smallest value is easy to keep if values only fall. You need no second heap.
twists:
  - change: Each step costs something, and only k steps are allowed.
    then: Then it matters how often each speaker changes. Count the steps for each option in the sorted list.
  - change: The sum of all volumes should be close to a target.
    then: The heap does not help. Think of reachable sums, one speaker after the other.
  - change: Volumes can only be doubled.
    then: There is no top any more. Go the other way with the smallest value on top, and stop when the gap only grows.
practice:
  name: Minimize Deviation in Array
  url: https://leetcode.com/problems/minimize-deviation-in-array/
bug:
  hints:
    - In the samples, no odd volume has to be doubled.
    - Try two speakers with the volumes 1 and 3. The best difference is 1. How do you reach it?
  broken: 'const heap = [...volumes]'
  fixed: 'const heap = volumes.map((volume) => (volume % 2 ? 2 * volume : volume))'
  why: An odd volume can be doubled, and this may be needed. The broken line starts without doubling, so these options are never seen.
---
On a stage, there are `n` speakers, and each one has a volume. The buttons on the speakers work in a strange way:

- If the volume is even, you can halve it.
- If the volume is odd, you can double it.

You can press the button of each speaker as often as you like, also not at all.

You want the speakers to be almost equally loud. What is the smallest possible difference between the loudest and the quietest speaker?

## Input

The first line has `n`. The second line has the `n` volumes.

## Output

Print the smallest difference.

## Limits

- `2 ≤ n ≤ 50,000`
- each volume is from `1` to `1,000,000,000`
