---
title: Canoes on a rope
level: medium
topic: linked-lists
added: 2026-12-29T20:17:00+06:00
summary: Canoes are tied behind each other. In each group of k, the order is turned around. Who is tied to whom now?
time: 2
memory: 256
samples: 2
notes:
  - The order was 2, 4, 1, 3, 5. The groups 2, 4 and 1, 3 are turned around, so it is now 4, 2, 3, 1, 5.
  - Two canoes are not enough for a group of three, so nothing changes.
hints:
  - Turn one group around on paper. Which ropes must be tied again inside the group, and which two at its ends?
  - For the ropes at the ends, you need the canoe in front of the group and the first canoe behind it. After the turn, which canoe is in front of the next group?
  - Put an imaginary canoe in front of all. Go k steps ahead first, to see if the group is complete. Then walk through the group and tie each canoe to the one that was in front of it. The old first canoe of the group is now its last one.
quiz:
  options: [bits, geometry, segment-trees]
  tell: >-
    Each canoe only knows the one behind it, and you have to change these links in place.
thinking:
  limits: >-
    There are up to 200,000 canoes, so you can walk along the rope a few times. But k can be large or small, so the work for each group must depend on its size only.
  slow: >-
    For each canoe of a group, search from the front of the rope for the one before it. This takes n steps each time.
  pattern: >-
    To turn a chain around, you need three places at a time. These are the canoe itself, the one that was in front of it, and the one behind it. A group is a short chain that must also be joined to the rest at both ends.
  build: >-
    Let place 0 be an imaginary canoe in front of the first one. Save the canoe before the group. Go k steps ahead from there. If you run out of canoes, you are done. Save the first canoe behind the group as well. Now walk through the group. Each canoe is tied to the previous one, and the first canoe of the group is tied to the canoe behind the group. At last, tie the canoe before the group to the new first one. The old first canoe is the one before the next group.
  corners: >-
    Save the next canoe before you change the rope, or the rest of the chain is lost. The last canoes stay as they are if there are fewer than k. With k = 1, nothing changes. The first canoe of all can change, too, and the imaginary one takes care of that.
complexity:
  time: O(n)
  space: O(1)
  why: Each canoe is passed twice, once to count the group and once to turn it. Besides the ropes themselves, only a few places are saved.
method:
  name: Turn a part of a chain around
  spot:
    - Links must change, but not the items
    - A part in the middle is turned around and joined again
    - Nothing should be copied
  steps:
    - Put an extra item in front of the chain.
    - Save the item before the part and the item behind it.
    - Walk through the part and point each link back.
    - Join both ends, and go on from the new last item.
  why: >-
    During the walk, all canoes that you have passed already form a chain in the new order, and its end is tied to the rest. All canoes that you have not passed are still in the old order. You hold the beginning of both chains, so nothing can get lost. Each step moves one canoe from the old chain to the front of the new one. When the group is used up, the new chain begins with the last canoe of the group, and only the canoe before the group has to learn this.
ways:
  - name: Write the order into a list
    time: O(n)
    note: Easy to get right, but it needs n more places. Turn parts of the list around and tie all ropes again.
  - name: One group, then the rest by recursion
    time: O(n)
    note: Short, but with k = 1 the calls are 200,000 deep, which is too much in many languages.
  - name: Change the links in place
    time: O(n)
    note: Needs only a few saved places.
tips:
  - Draw three canoes and the arrows between them before you write the inner loop.
  - An extra item in front removes the special case for the first group.
  - Print the whole chain after each group while you test. A circle or a lost end is easy to see then.
twists:
  - change: Only each second group is turned around.
    then: Walk k canoes ahead without a change after each turned group.
  - change: The groups are counted from the end of the rope.
    then: Count all canoes first, and skip the remainder at the front.
  - change: A shorter group at the end is turned around, too.
    then: Leave out the first walk, and stop the turn when the chain ends.
practice:
  name: Reverse Nodes in k-Group
  url: https://leetcode.com/problems/reverse-nodes-in-k-group/
bug:
  hints:
    - In the samples, the last full group is never at the end of the rope.
    - Six canoes make two groups of three. Is the second group complete?
  broken: 'if (!behind[end]) return answer()'
  fixed: 'if (!end) return answer()'
  why: The broken line stops when it reaches the last canoe, and not when it runs out of canoes. So a full group at the end of the rope is not turned around.
---
`n` canoes are on a trip, tied behind each other with ropes. For each canoe, you only know which one is tied behind it.

After the break, the canoes take turns in front. Counted from the front, each `k` canoes form a group, and in each group the order is turned around. If fewer than `k` canoes are left at the end, they stay as they are. The groups themselves keep their order.

Find out which canoe is first now, and which one is tied behind each canoe.

## Input

The first line has `n`, `k` and the number of the first canoe. The second line has `n` numbers. The number at place `i` is the canoe behind canoe `i`, or `0` if there is none.

## Output

Print the number of the new first canoe. On the second line, print the canoe behind each canoe from `1` to `n`, or `0`, in the same way as in the input.

## Limits

- `1 ≤ n, k ≤ 200,000`
- all `n` canoes are on the same rope
