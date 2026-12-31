---
title: Hikes that always end
level: medium
topic: graphs
added: 2026-12-31T12:20:00+06:00
summary: Trails go only one way, and some lead in circles forever. From which huts does every hike come to an end?
time: 3
memory: 512
samples: 2
notes:
  - From 5, all trails lead to 4 or 6, where hikes end. From 1, 2 and 3, you can walk in a circle.
  - From each hut, there is only one way, and it ends at hut 3.
hints:
  - Which huts are calm for sure, without any thinking?
  - Those without a trail that starts there. Now look at the huts whose trails all lead to calm huts. What about them?
  - They are calm too. So begin with the ends, and walk backwards. For each hut, count the trails that do not yet lead to a calm hut. When this count is 0, the hut is calm.
quiz:
  options: [dynamic-programming, queues, shortest-paths]
  tell: >-
    There are places with one-way links, and you want to know who can get into a circle. Begin at the ends, where the answer is known, and follow the links backwards.
thinking:
  limits: >-
    There are up to 200,000 huts and 300,000 trails. A search from each hut takes up to 100,000,000,000 steps. You need about one look at each trail.
  slow: >-
    For each hut, visit everything that can be reached, and check if one of these huts can reach itself. This works for a few hundred huts.
  pattern: >-
    A hut is calm if all huts right after it are calm. So the knowledge flows against the direction of the trails, from the ends to the starts. This is the same idea as an order of tasks, but backwards.
  build: >-
    For each hut, store the huts that have a trail to it, and the number of trails that start there. Put all huts without an exit into a list. Go through this list while it grows. For each hut in it, visit all huts with a trail to it, and lower their count by 1. If a count becomes 0, add this hut to the list. At the end, the list has exactly the calm huts. Sort it for the output.
  corners: >-
    One bad trail is enough to make a hut restless, so all trails must lead to calm huts, and not only one of them. A hut before a circle is restless too, even if it is not on the circle itself. A trail can lead from a hut back to the same hut. It is possible that no hut is calm.
complexity:
  time: O(n log n + m)
  space: O(n + m)
  why: Each trail is used once. Only sorting the answer needs a bit more.
method:
  name: Peel from the ends, against the direction
  spot:
    - One-way links that may form circles
    - A property that needs all next places
    - The answer is clear at the ends
  steps:
    - Turn all links around.
    - Count the exits of each place.
    - Begin with the places without an exit.
    - Lower the counts, and add places that reach 0.
  why: >-
    Every hut in the list is calm. Its trails lead only to huts that are earlier in the list, so each step of a hike moves to an earlier place in the list, and this must end. Every hut that is not in the list has at least one trail to another hut that is not in the list, or its count would be 0. So from there, a hiker can always choose such a trail again, and the hike never ends. This means that the list has exactly the calm huts.
ways:
  - name: Search from each hut
    time: O(n × (n + m))
    note: Look for a circle among all huts that can be reached. Good for testing.
  - name: One walk in depth with three colours
    time: O(n + m)
    note: White is new, grey is on the current way, black is calm. A trail to a grey hut shows a circle. Needs your own stack for long ways.
  - name: Peel from the ends
    time: O(n + m)
    note: A list and one counter for each hut. Nothing calls itself.
tips:
  - If a property depends on the next places, compute it backwards. If it depends on the places before, compute it forwards.
  - The order of the list is useful as well. It is an order in which you can compute other values, such as the longest hike from each calm hut.
  - In JavaScript, sorting numbers needs a rule. Without it, the numbers are compared like words.
twists:
  - change: You want the longest hike from each calm hut.
    then: When you lower the count of a hut, also raise its longest hike to one more than that of the calm hut.
  - change: You want to know which huts are on a circle.
    then: A restless hut can also be only on the way to a circle. Find the groups of huts that can reach each other.
  - change: The hiker wants to walk forever, and at some huts a friend chooses the trail.
    then: Now this is a game. A hut of the friend is calm if one trail leads to a calm hut.
practice:
  name: Find Eventual Safe States
  url: https://leetcode.com/problems/find-eventual-safe-states/
bug:
  hints:
    - In the samples, no hut has a number with two digits.
    - How does JavaScript sort the numbers 9 and 10 if you do not tell it how to compare?
  broken: 'calm.sort()'
  fixed: 'calm.sort((a, b) => a - b)'
  why: Without a rule for comparing, JavaScript turns the numbers into text. Then 10 comes before 9, because the letter 1 comes before the letter 9.
---
In a national park, there are `n` huts and `m` trails. Each trail leads from one hut to another and can be walked in one direction only. At some huts, no trail starts. Every hike that gets there comes to its end.

A hiker walks from hut to hut and chooses any trail at each one. The hiker only stops when there is no trail to go on.

A hut is calm if every hike that begins there comes to an end after some time, no matter which trails the hiker chooses. If a hiker could walk forever from there, the hut is restless.

Find all calm huts.

## Input

The first line has `n` and `m`. Each of the next `m` lines has two numbers `a` and `b`, for a trail from hut `a` to hut `b`.

## Output

Print the number of calm huts on the first line. If there are any, print their numbers on the second line, from the smallest to the largest.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ m ≤ 300,000`
- the huts have the numbers `1` to `n`
- there can be several trails from one hut to another, and a trail can lead back to the hut where it starts
