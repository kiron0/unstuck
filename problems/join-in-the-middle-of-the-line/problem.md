---
title: Join in the middle of the line
level: medium
topic: queues
added: 2027-01-01T13:21:00+06:00
summary: People join and leave a line at the front, at the back and in the middle. Who leaves each time?
time: 2
memory: 256
samples: 2
notes:
  - The line is 4, then 4 7, and then 5 joins in the middle, so it is 4 5 7. The front is 4, and the back is 7.
  - With 1 and 2 in the line, the middle is the one closer to the front, so 1 leaves. Then 2 leaves. After that, the line is empty.
hints:
  - The front and the back of a line are easy to reach. What makes the middle difficult?
  - If the line is one long list, all people behind the middle have to move. Could the middle be the end of something?
  - Cut the line into two halves. Then the middle is always at the back of the first half or at the front of the second one. After each change, move at most one person so that both halves are of the same size again.
quiz:
  options: [linked-lists, stacks, fenwick-trees]
  tell: >-
    People join and leave at fixed points of a line, and never at any other place. Such points are fast if they are the ends of queues.
thinking:
  limits: >-
    There are up to 200,000 events, and the line can have as many people. Moving half of the line for each event can take 20,000,000,000 steps. With two halves, each event needs only a few.
  slow: >-
    Keep the line as one list, and insert or remove at the place in the middle.
  pattern: >-
    Each event changes the length of the line by one. So the middle moves by at most one place. Two halves can follow this with a single person who changes sides.
  build: >-
    Keep two queues that are open at both ends. The first half may never be longer than the second one, and the second one is at most one person longer. Joining at the front goes to the first half, and joining at the back goes to the second half. Somebody who joins in the middle goes to the back of the first half. To leave from the middle, look at the sizes. If they are equal, the last one of the first half leaves, and otherwise the first one of the second half. After each event, balance the halves.
  corners: >-
    If the line is empty, print -1, and nothing changes. With only one person, the first half is empty, so leaving at the front must take this person from the second half. With an even number of people, the middle is the one closer to the front.
complexity:
  time: O(n)
  space: O(n)
  why: Each event touches only the ends of both halves, and at most one person changes sides.
method:
  name: Two halves that stay balanced
  spot:
    - Changes at both ends and in the middle
    - The middle moves only slowly
    - One long list would have to move too much
  steps:
    - Cut the line into two halves.
    - Let each half be open at both ends.
    - Do the event at the right end of the right half.
    - Move one person if the sizes do not fit any more.
  why: >-
    The two halves together are always the line in the right order, the first half in front of the second one. Every event keeps this true. Balancing moves the last person of the first half to the front of the second one, or back, and this does not change the order either. After balancing, the first half has s / 2 people, rounded down, if the line has s people. If s is even, the middle closer to the front is at place s / 2, which is the last one of the first half. If s is odd, the middle is right behind the first half. So the person in the middle is always at an open end. Somebody who joins in the middle has s / 2 people in front, rounded down, which is exactly the first half.
ways:
  - name: One list
    time: O(n²)
    note: Insert and remove in the middle. Short, and good for testing.
  - name: Two queues
    time: O(n)
    note: Each event is a few steps at the ends.
  - name: Chain with a finger
    time: O(n)
    note: Link each person to both neighbours, and let a finger point to the middle. It moves by at most one place for each event.
  - name: Tree with places
    time: O(n log n)
    note: A search tree with counts finds any place, not only the middle. This is more than you need here.
tips:
  - If a place inside a list changes only by small steps, cut the list there. Then the place becomes an end.
  - Write one function that balances, and call it after each event. So you cannot forget a case.
  - Count the sizes for 1, 2, 3 and 4 people by hand, and check who is the middle each time.
twists:
  - change: The middle closer to the back counts if there are two.
    then: Let the first half be the longer one. Then the rules are mirrored.
  - change: People can also join behind a friend who is already in the line.
    then: Now any place can change. Use a chain of neighbours, and a map from each person to their links.
  - change: The person in the middle should always be the one with the middle height.
    then: This is another problem. Keep two heaps, one for the smaller and one for the larger half.
practice:
  name: Design Front Middle Back Queue
  url: https://leetcode.com/problems/design-front-middle-back-queue/
bug:
  hints:
    - In the samples, nobody leaves from the middle of a line with three or more people.
    - Three people stand in the line. In which half is the middle one?
  broken: 'if (place === "middle") return head.size > 0 ? head.popBack() : tail.popFront()'
  fixed: 'if (place === "middle") return head.size === tail.size ? head.popBack() : tail.popFront()'
  why: With an odd number of people, the second half is longer, and the middle one is at its front. The broken line takes the person before the middle.
---
In front of a cinema, people stand in a line. It is a friendly line, and there are three places where somebody may join or leave: the front, the middle and the back.

- `join front x`: person `x` joins in front of everybody else.
- `join back x`: person `x` joins behind everybody else.
- `join middle x`: person `x` joins in the middle. If there are `s` people in the line, then `s / 2` of them, rounded down, are in front of `x`.
- `leave front`, `leave back` and `leave middle`: the person at this place leaves. If there are two people in the middle, the one closer to the front leaves.

At the beginning, the line is empty. For each time when somebody should leave, find out who it is.

## Input

The first line has the number of events `n`. Each of the next `n` lines has one event.

## Output

For each event with `leave`, print the number of the person on a line of its own. If the line is empty, print `-1`.

## Limits

- `1 ≤ n ≤ 200,000`
- all people have numbers from `1` to `1,000,000,000`
- there is at least one event with `leave`
