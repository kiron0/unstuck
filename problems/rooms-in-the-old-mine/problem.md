---
title: Rooms in the old mine
level: hard
topic: trees
added: 2026-12-30T23:20:00+06:00
summary: Each room of a mine lies behind another one. What is the most gold you can get if you open exactly k rooms, for each k?
time: 2
memory: 256
samples: 2
notes:
  - For two rooms, open 1 and 3. For three rooms, 1, 2 and 4 give 5 + 1 + 9 = 15, which is more than 1, 3 and 2.
  - The rooms lie one behind the other, so there is only one way for each k.
hints:
  - Suppose that a room has two branches behind it, and you know the best results for each branch alone. How do you get the best result for five rooms?
  - Keep a list for each room. It says how much gold you can get with 1, 2, 3 and more rooms of its branch, when the room itself is open. How do you put the list of a branch into the list of the room in front?
  - Try all splits, i rooms from the part so far and j rooms from the new branch, where j can be 0. Make sure that each branch is used only once. The lists are only as long as the branches, and that keeps the work small.
quiz:
  options: [greedy, heaps, segment-trees]
  tell: >-
    A small gain can hide a large one behind it, so you cannot just take the best next room. Each branch gives a list of results, and the lists are joined from the ends to the entrance.
thinking:
  limits: >-
    There are up to 3,000 rooms. For each room, there is a list with up to 3,000 results. If joining always took 3,000 × 3,000 steps, this would be 27,000,000,000. But most branches are small.
  slow: >-
    Try all sets of rooms and check that each open room has an open room in front of it. This works for about 15 rooms.
  pattern: >-
    What happens in one branch does not change what is possible in another one. Only the number of rooms is shared between them.
  build: >-
    Room i always lies behind a room with a smaller number, so go from the last room to the first. When you come to a room, all branches behind it are already joined to it. Join its list to the list of the room in front. For i rooms from the front part and j rooms from the branch, the sum is a result for i + j rooms. If you work in the same list, go from large i to small i.
  corners: >-
    You can take nothing from a branch, and this must be allowed. The first room must always be open, so each list begins with the gold of its own room. The sums can be up to 3,000,000,000,000, which is too much for 32 bits.
complexity:
  time: O(n²)
  space: O(n)
  why: Joining two parts takes as many steps as there are pairs with one room in each part. Each pair of rooms meets only once in the whole process.
method:
  name: Join lists from the branches (knapsack on a tree)
  spot:
    - An item needs the item in front of it
    - The number of chosen items is limited
    - Branches do not influence each other
  steps:
    - Give each item a list with only itself.
    - Go from the ends to the start.
    - Join each list to the list in front, trying all splits.
    - Use each branch only once.
  why: >-
    Take the best choice of k rooms with room v open. In each branch behind v, it has some number of rooms, perhaps 0. If it has at least one, the first room of this branch is open. Its part there must be the best one for this number, because otherwise you could replace it and get more gold. So the best choice is a sum of entries from the lists, and joining tries all splits, so it finds this sum. The other way round, every sum that is tried is a real choice of rooms. So each list is exactly right, and the list of room 1 holds the answers.
ways:
  - name: Try all sets of rooms
    time: O(2ⁿ × n)
    note: Good for testing.
  - name: Table over rooms in walking order
    time: O(n²)
    note: Number the rooms so that each branch is a stretch. Either take a room and go on, or skip its whole branch.
  - name: Join lists from the branches
    time: O(n²)
    note: Easy to change for other rules, because each room has its own list.
tips:
  - Always limit the loops by the real sizes of the two parts. With full loops, the same code needs O(n³) steps.
  - To see that the work is small, count pairs of rooms. Two rooms are paired only once, at the place where their branches meet.
  - If you store results in the list that you read from, think about the order. The wrong order uses the same branch several times.
twists:
  - change: Opening a room costs money, and you have a budget. How many rooms can you open?
    then: Compute the smallest cost for each k in the same way. Then take the largest k within the budget.
  - change: You can only open 100 rooms, but the mine has 100,000.
    then: Cut each list after 100 entries. The work is then only about n × 100 steps.
  - change: There is no entrance. The open rooms only have to be connected.
    then: Each connected choice has one room that is nearest to room 1. So take the best value for each k over the lists of all rooms.
practice:
  name: Karen and Supermarket
  url: https://codeforces.com/problemset/problem/815/C
bug:
  hints:
    - In the samples, the branch with more gold is always joined first.
    - Room 1 has two rooms behind it, with 8 and 3 gold. Can you ever get more than 11 from them?
  broken: 'for (let i = 1; i <= size; i++) {'
  fixed: 'for (let i = size; i > 0; i--) {'
  why: The results are written into the same list. If you go from small i to large i, you read entries that already hold rooms of this branch, and you add the branch again. Going from large to small, you only read old entries.
---
An old mine has `n` rooms with the numbers 1 to `n`. All of them are closed. Room 1 lies at the entrance. Every other room lies directly behind one other room, and you can only open it if the room in front of it is open.

In each room, there is some gold. When you open a room, you get its gold.

You do not know yet how many rooms you may open. So for each `k` from 1 to `n`, find the largest amount of gold that you can get by opening exactly `k` rooms.

## Input

The first line has `n`. The second line has the gold in the rooms 1 to `n`. The third line has `n - 1` numbers, the rooms in front of the rooms 2 to `n`. The room in front always has a smaller number. For `n = 1`, there is no third line.

## Output

Print `n` numbers, the largest amount of gold for each `k` from 1 to `n`.

## Limits

- `1 ≤ n ≤ 3,000`
- the gold in each room is from `1` to `1,000,000,000`
