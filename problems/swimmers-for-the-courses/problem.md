---
title: Swimmers for the courses
level: medium
topic: heaps
added: 2027-01-01T17:12:00+06:00
summary: Some children who can swim join the courses. Send them where the average share grows the most.
time: 2
memory: 256
samples: 2
notes:
  - The first course has 1 swimmer among 2 children. With one more, the share grows from 1/2 to 2/3. The next one brings it to 3/4. The second course has 4 of 5, and there, one child raises the share only from 4/5 to 5/6.
  - In the first course, all children can swim already, so nobody can raise this share. All three go to the second course.
hints:
  - Where does one single child help the most? Write down the share before and after, and look at the difference.
  - Each more child in the same course helps less than the one before. So what happens if you always choose the course with the largest gain at this moment?
  - After each step, only one course has a new gain. Keep the courses in a heap, take the top one, add one child, and put it back. Compare the gains with whole numbers.
quiz:
  options: [greedy, binary-search, dynamic-programming]
  tell: >-
    The best item must be taken again and again, and after each step only this one item changes. A heap gives you the best one at any time.
thinking:
  limits: >-
    There are up to 50,000 courses and 50,000 children. Looking at all courses for each child takes 2,500,000,000 steps. With a heap, each child needs about 16 steps.
  slow: >-
    For each child, compute the gain of every course and choose the largest.
  pattern: >-
    The courses do not influence each other, and in each course the gain gets smaller with every child. In such a case, it is right to take the largest gain at each moment.
  build: >-
    In a course with t children, let m be the number of those who cannot swim. One more swimmer raises the share by m / (t × (t + 1)). The number m never changes. To compare two gains, multiply crosswise, so that only whole numbers are used. Put all courses into a heap with the largest gain at the top. For each child, take the top course, count one child more, and put it back.
  corners: >-
    A course where everyone can swim has a gain of 0. The course with the lowest share is not always the best choice, since it may be very large. Equal gains go to the course with the smaller number. Rounded numbers can make a mistake with almost equal gains.
complexity:
  time: O(n + k log n)
  space: O(n)
  why: Each of the k children needs one change in the heap.
method:
  name: Take the largest gain again and again
  spot:
    - Equal units are shared among many places
    - Each more unit at one place helps less
    - The places do not influence each other
  steps:
    - Write down the gain of one more unit.
    - Put all places into a heap by this gain.
    - Take the top one and give it a unit.
    - Put it back with its new gain.
  why: >-
    Write down the gains of all possible children for each course, one after the other. In every course, these numbers get smaller. Any plan with k children takes the first few gains from each course, so its whole gain is a sum of k of these numbers. No sum of k numbers can be larger than the sum of the k largest ones. Always taking the largest gain that is free takes exactly these numbers. This is an allowed plan, because within a course, the larger gains come first. So no other plan can be better.
ways:
  - name: Look at all courses for each child
    time: O(n × k)
    note: The same choices, but too slow. Good for testing.
  - name: Heap of gains
    time: O(n + k log n)
    note: Only one course changes in each step.
  - name: Guess the smallest gain that is still taken
    time: O(n × log(range)²)
    note: For each guess, count how many children would bring at least this gain. This is good when k is gigantic.
tips:
  - Write the gain as one fraction and make it simple. Here the upper part never changes, and only the size grows.
  - Compare a/b with c/d by comparing a × d with c × b. Check that the products are small enough.
  - If you only change the top of a heap, let it sink. This is faster than taking it out and putting it in again.
twists:
  - change: The lowest share should become as high as possible.
    then: Always help the course with the lowest share, or guess the share and count the children who are needed.
  - change: Each more child helps more than the one before.
    then: The greedy way fails. Use a table over the courses and the number of children.
  - change: Children can also move from one course to another.
    then: Each course then has a gain for one more child and a loss for one child less. You need a heap for both.
practice:
  name: Maximum Average Pass Ratio
  url: https://leetcode.com/problems/maximum-average-pass-ratio/
bug:
  hints:
    - In the samples, the course with the lowest share is also the best choice.
    - Compare a course with 1 of 2 and one with 10 of 100. Which share is lower? By how much does each of them grow with one child?
  broken: 'const weight = (course: Course) => course.size'
  fixed: 'const weight = (course: Course) => course.size * (course.size + 1)'
  why: The broken line compares the part of children who cannot swim, so it helps the course with the lowest share. In a large course, one child changes almost nothing.
---
A pool has `n` swimming courses. In course `i`, there are `t` children, and `p` of them can already swim. So the share of this course is `p / t`.

Now `k` more children come, and all of them can swim. Each one joins one of the courses. This raises both numbers of this course by one.

The pool wants the average of the `n` shares to be as large as possible. How many of the new children should join each course?

If several plans are equally good, take the one that sends the most children to course `1`. If there is still more than one, look at course `2`, and so on.

## Input

The first line has `n` and `k`. Each of the next `n` lines has `p` and `t` for one course.

## Output

Print `n` numbers on one line: how many new children join each course.

## Limits

- `1 ≤ n ≤ 50,000` and `1 ≤ k ≤ 50,000`
- `1 ≤ p ≤ t ≤ 50,000`
