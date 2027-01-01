---
title: Fewest stops for the bike
level: hard
topic: heaps
added: 2027-01-01T11:22:00+06:00
summary: An electric bike can be charged at cafés along the road. How many stops does it need at least to arrive?
time: 2
memory: 256
samples: 2
notes:
  - With 10 km, the bike passes the cafés at 3 and at 8. A stop at 8 gives 15 km more, so it can get as far as 25. Then a stop at 20 gives 10 km more, and this is enough for 30 km. One stop alone is never enough.
  - The battery is large enough for the whole road.
hints:
  - Do you have to decide at a café whether you stop there? What if you decide later, when the battery is empty?
  - Keep riding, and remember what each café on the way could have given you. When the battery is empty, go back in your mind. Which of these cafés would have been the best one?
  - It is the one with the most energy. Put the gifts of all cafés that you pass into a heap. Each time the range is not enough, take out the largest one.
quiz:
  options: [greedy, dynamic-programming, binary-search]
  tell: >-
    Again and again, you need the largest of all the offers so far, and new offers arrive all the time. That is the job of a heap.
thinking:
  limits: >-
    There are up to 200,000 cafés. A table over cafés and numbers of stops would need 20,000,000,000 steps. With a heap, every café goes in once and comes out at most once.
  slow: >-
    For each number of stops, save the farthest point that you can get to. Update this list for each café.
  pattern: >-
    What matters is only the sum of the energy that you collected. It does not matter if you think about a stop now or later, as long as you have really passed the café. So wait, and decide only when you have to.
  build: >-
    Let the range be the farthest point that the bike gets to. While the range is smaller than the length of the road, put all cafés up to this point into the heap. If the heap is empty, the bike cannot go on, and the answer is -1. Otherwise, take out the largest gift, add it to the range, and count one stop.
  corners: >-
    A café exactly at the end of the range can still be used. Two cafés may be needed at the same moment, so repeat the step. If the range is large enough from the beginning, the answer is 0. There may be no cafés at all.
complexity:
  time: O(n × log n)
  space: O(n)
  why: Each café is put into the heap once and taken out at most once.
method:
  name: Collect offers, and take the best one when needed
  spot:
    - Something runs out along a way
    - Each offer can be used once
    - As few uses as possible
  steps:
    - Go as far as you can without a new use.
    - Put all offers on the way into a heap.
    - When you are stuck, take the largest one.
    - If there is none, it is not possible.
  why: >-
    The heap always holds exactly the cafés that were passed and not used. When the bike is stuck, every possible plan has to use at least one more café up to this point, because nothing behind it can be reached. Taking the largest gift is the best of these choices. It leads to the farthest range after this number of stops. And with a larger range, the bike can reach every café that it could reach with a smaller one. So after each number of stops, this method is at least as far as any other plan with the same number. That is why it also arrives first.
ways:
  - name: Try all choices
    time: O(2^n)
    note: Only for a few cafés.
  - name: Farthest point for each number of stops
    time: O(n²)
    note: A simple table. Good for testing and for some thousand cafés.
  - name: Heap
    time: O(n × log n)
    note: Decide later, and always take the best offer so far.
tips:
  - If a decision is hard now, ask if it can wait. Often a heap can keep all the open choices.
  - Think about a range and not about the battery. Then a stop is just an addition.
  - Check the case where two stops are needed at once. An "if" instead of a loop is a common mistake.
twists:
  - change: Each café has a price, and the whole trip should be as cheap as possible.
    then: This is a different problem. The largest gift is not always the best one, and you need a table or a shortest way with the battery as a part of the state.
  - change: The battery has a limited size.
    then: Waiting does not work any more, because a full battery wastes energy. At each café, think about the next one that you can reach.
  - change: You want to know the smallest battery for at most k stops.
    then: Guess the battery, count the stops with this method, and halve the range of guesses.
practice:
  name: Minimum Number of Refueling Stops
  url: https://leetcode.com/problems/minimum-number-of-refueling-stops/
bug:
  hints:
    - In the samples, the battery is never empty exactly at a café.
    - The bike starts with 5 km, and there is a café at 5. Can you stop there?
  broken: 'while (at < cafes.length && cafes[at][0] < range) push(heap, cafes[at++][1])'
  fixed: 'while (at < cafes.length && cafes[at][0] <= range) push(heap, cafes[at++][1])'
  why: The bike arrives at the café with its last bit of energy, and it can be charged there. The broken line leaves out this café.
---
You want to ride an electric bike along a road of `d` kilometres. At the start, the battery has enough energy for `s` kilometres.

There are `n` cafés along the road where you can charge the bike. Each café has a spare battery with energy for some more kilometres. If you stop, you get all of this energy, and your bike can store as much as you like. Each café can help you only once, and you never ride back.

Every stop takes a lot of time. What is the smallest number of stops to get to the end of the road?

## Input

The first line has `n`, `d` and `s`. Each of the next `n` lines has two numbers for a café, its distance from the start and the kilometres that you get there. The cafés are sorted by distance.

## Output

Print the smallest number of stops. If you cannot arrive, print `-1`.

## Limits

- `0 ≤ n ≤ 200,000`
- `1 ≤ d, s ≤ 1,000,000,000`
- all distances are different and between `0` and `d`, without both ends
- each café gives from `1` to `1,000,000,000` kilometres
