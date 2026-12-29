---
title: Toy trains
level: easy
topic: linked-lists
added: 2026-12-29T14:17:00+06:00
summary: A child joins and separates the cars of toy trains all afternoon. Which trains stand on the floor in the evening?
time: 2
memory: 256
samples: 2
notes:
  - Car 2 is behind car 1 for a while. Then it is taken off, and car 3 takes its place.
  - The second step hangs the train 3, 4 behind car 1. Car 2 stands alone.
hints:
  - Do you need to know the whole train to join two cars? What changes in the middle of a train when its end is moved?
  - Only the coupling between two cars changes. So store for each car which one is directly behind it, and which one is directly in front of it.
  - To join a and b, write down b behind a and a in front of b. To open the coupling in front of b, first look up the car there, and clear both notes. In the evening, start at each car without a car in front, and follow the notes.
quiz:
  options: [segment-trees, binary-search, dynamic-programming]
  tell: >-
    The order is only built from direct neighbours, and it changes at one place at a time.
thinking:
  limits: >-
    There are up to 100,000 cars and 100,000 steps. Trains can be very long, so no step may move a whole train.
  slow: >-
    Store each train as an array. To join two trains, copy one array to the end of the other one. A long train that is joined and opened again and again makes this 10 billion copies.
  pattern: >-
    A train is known completely if each car knows its neighbours. That is a linked list. A join or a cut changes only two notes, no matter how long the trains are.
  build: >-
    Keep two arrays, behind and front, with 0 for no car. Go through the steps and change the two notes that belong to the coupling. At the end, go through the cars from 1 to n. Each car with nobody in front begins a train. Follow behind until it is 0, and print the cars on the way.
  corners: >-
    A cut must clear both notes. If only one is cleared, a car can appear in two trains. A car can stand alone, and it is a train too. To find the car in front of b, look it up before you clear the note.
complexity:
  time: O(n + q)
  space: O(n)
  why: Each step changes two notes, and each car is printed once.
method:
  name: Notes for both neighbours
  spot:
    - An order changes at single places, and not everywhere
    - Pieces are joined or cut in the middle
    - The whole order is needed only rarely, or only at the end
  steps:
    - Store the next and the previous item for each item.
    - Change both sides of a link in the same step.
    - Find the beginnings, which are the items without a previous one.
    - Walk along the links to read the order.
  why: >-
    The notes always agree with the floor. If b is noted behind a, then a is noted in front of b. Each step keeps this true, because it changes both notes of one coupling and no other coupling moves. So in the evening, the notes describe exactly the couplings that are closed, and the walk from each first car reads each train from front to back.
ways:
  - name: One array for each train
    time: O(n × q)
    note: Easy to print, but long trains are copied again and again.
  - name: Notes for both neighbours
    time: O(n + q)
    note: Each step is quick. To reach the middle of a train, you still have to walk.
tips:
  - Arrays with car numbers work as well as objects with pointers. They are shorter and faster.
  - Always write the two changes of a link directly below each other. Then you do not forget one.
  - Use 0 for no car, and number the cars from 1. Then an extra place at 0 catches harmless writes.
twists:
  - change: You need the length of the train of a car after each step.
    then: Notes are not enough, because you would have to walk. If trains are only joined, use union-find with sizes.
  - change: A whole train can be turned around.
    then: Do not trust the names front and behind anymore. Store two neighbours without an order, and look where you come from while you walk.
  - change: Which car is the k-th one of a train?
    then: Use a balanced tree for each train, for example a treap, which can be cut and joined.
practice:
  name: Play Train
  url: https://atcoder.jp/contests/abc225/tasks/abc225_d
bug:
  hints:
    - In the samples, a car that loses the one behind it always gets a new one.
    - The coupling in front of a car is opened. Whose note about the car behind must be cleared?
  broken: 'behind[a] = 0'
  fixed: 'behind[front[a]] = 0'
  why: The broken line clears the note of the car itself. But the coupling that is opened lies between this car and the one in front of it.
---
A child has `n` toy cars, numbered from `1` to `n`. In the morning, all of them stand alone on the floor.

During the day, the child does `q` steps. There are two kinds.

- `join a b` hangs car `b` behind car `a`. Before this step, car `a` is the last car of its train, and car `b` is the first car of another train. All cars behind `b` come along.
- `cut a` opens the coupling between car `a` and the car in front of it. Before this step, there is always such a car. Car `a` and all cars behind it stay together.

Which trains stand on the floor in the evening?

## Input

The first line has `n` and `q`. Each of the next `q` lines has one step.

## Output

Print each train on its own line, with its cars from front to back. Sort the lines by the number of the first car. A car that stands alone is a train too.

## Limits

- `1 ≤ n ≤ 100,000`
- `1 ≤ q ≤ 100,000`
