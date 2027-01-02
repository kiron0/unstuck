---
title: Boxes of fruit on the ramp
level: easy
topic: queues
added: 2027-01-02T15:14:00+06:00
summary: Boxes go in at the top and come out at the bottom. Add up the weight of each delivery.
time: 1
memory: 256
samples: 2
notes:
  - The first delivery takes all 3 boxes with the weight 4, which gives 12. The second one takes 2 boxes with the weight 10.
  - There is one delivery with 2 boxes of 5 and 1 box of 3. This gives 13.
hints:
  - Up to 1,000,000 boxes can come at once. But what do all these boxes have in common?
  - Keep one note for each truck, with the weight and the number of boxes that are left. Which note is used first?
  - A delivery may need only a part of a note. What do you do with the note then? And what do you do if the note is not enough?
quiz:
  options: [stacks, prefix-sums, two-pointers]
  tell: >-
    What goes in first also comes out first. New things are added at one end, and old ones leave at the other end.
thinking:
  limits: >-
    There can be 200,000 events with up to 1,000,000 boxes each. So the boxes cannot be stored one by one. But there are at most 200,000 groups of equal boxes.
  slow: >-
    Put each single box into a list, and take single boxes out.
  pattern: >-
    Equal boxes that arrive together can stay one group. A group gets smaller, but its weight never changes.
  build: >-
    Keep a list of groups and the place of the first group that is not empty. For a truck, add a group at the end. For a delivery, look at the first group. Take as many boxes as you still need, or all boxes of the group if it has fewer. Add the number times the weight to the sum. If the group is empty now, move on to the next one. Go on until the delivery is complete.
  corners: >-
    A group that is only partly used must stay at the front. One delivery can use many groups, and one group can be used for many deliveries. The sum can be very large, so use a type for large numbers.
complexity:
  time: O(q)
  space: O(q)
  why: Each step of a delivery either empties a group or ends the delivery. So there are at most two steps for each event.
method:
  name: A queue of groups
  spot:
    - First in, first out
    - Equal items come in huge numbers
    - Parts of a group can leave
  steps:
    - Store groups with a size and a value.
    - Take from the group at the front.
    - Make it smaller or remove it.
    - Repeat until you have enough.
  why: >-
    The groups in the list stand in the order in which the trucks came, and this is also the order of the boxes on the ramp. Inside a group, all boxes are the same, so it does not matter which one leaves first. A delivery takes the front boxes, and these are boxes of the first groups, in order. So the sum is exactly the weight of the boxes that really roll out. If a group is emptied, it never comes back. Each delivery has at most one step that does not empty a group, which is its last one. This is why the whole work is so small, even if the numbers of boxes are huge.
ways:
  - name: Each box alone
    time: O(number of boxes)
    note: Good for testing with small numbers.
  - name: Groups of equal boxes
    time: O(q)
    note: A list and one place for the front are enough.
  - name: Running totals
    time: O(q × log(q))
    note: Note for each truck how many boxes and how much weight came in total. A delivery is the difference of two such totals, and halving finds the right truck.
tips:
  - If many equal items arrive together, store them as one item with a count.
  - Do not remove the first item of a long list by shifting everything. Move a place for the front instead.
  - Count the steps over all events together. A single event can be long, but not many of them.
twists:
  - change: The boxes come out at the top, where they went in.
    then: Then the last group is used first. Use a stack of groups.
  - change: You want to know the heaviest box of each delivery.
    then: Keep the largest weight of the groups that you use, in the same walk.
  - change: Boxes can also be taken out at the top of the ramp.
    then: Use a list with two open ends, and take groups from both sides.
practice:
  name: Cylinder
  url: https://atcoder.jp/contests/abc247/tasks/abc247_d
bug:
  hints:
    - In the samples, no group is used for more than one delivery.
    - Let a truck bring 3 boxes, and make two deliveries with 1 box each. Where does the second box come from?
  broken: 'front++'
  fixed: 'if (groups[front].count === 0) front++'
  why: A group stays at the front until it is empty. The broken line leaves it after the first use, and its other boxes are lost.
---
At a market, there is a long ramp for boxes of fruit. Boxes are put on the ramp at the top, one behind the other, and they roll down. At the bottom, the box that was put on first comes out first.

There are two kinds of events:

- A truck comes and brings `c` boxes, and each of them weighs `x` kilograms. They all go on the ramp, behind the boxes that are already there.
- A delivery needs `c` boxes. They are taken from the bottom of the ramp.

For each delivery, print the total weight of its boxes.

## Input

The first line has `q`, the number of events. Then `q` lines follow. A truck is written as `1 x c`, and a delivery is written as `2 c`.

There are always enough boxes for each delivery.

## Output

Print one line for each delivery.

## Limits

- `1 ≤ q ≤ 200,000`
- `x` is from `1` to `1,000,000`
- in a truck line, `c` is from `1` to `1,000,000`
- there is at least one delivery, and each one takes at least one box
