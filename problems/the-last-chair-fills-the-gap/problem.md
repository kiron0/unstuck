---
title: The last chair fills the gap
level: medium
topic: hashing
added: 2027-01-01T15:21:00+06:00
summary: When somebody leaves, the person on the last chair moves into the gap. Who sits on a certain chair?
time: 2
memory: 256
samples: 2
notes:
  - The people 5, 8 and 2 sit on the chairs 1, 2 and 3. When 2 leaves, this is the last chair, so nobody has to move. Then chair 2 has person 8, and chair 3 is empty.
  - Person 7 comes twice, but is already there the second time. Person 9 is not there and cannot leave.
hints:
  - Which two questions do you have to answer quickly? One goes from a chair to a person. What is the other one?
  - To remove a person, you must know their chair. So keep two things, a list from chairs to people and a map from people to chairs. What changes when somebody leaves from the middle?
  - Only one person moves, the one on the last chair. Put this person into the gap in the list, and do not forget to write the new chair into the map.
quiz:
  options: [linked-lists, queues, heaps]
  tell: >-
    Things are looked up by their name and also by their place. A map from names to places next to a plain list can do both at once.
thinking:
  limits: >-
    There are up to 200,000 events. Searching the whole list for a person each time can take 20,000,000,000 steps. With a map, each event needs only a few steps.
  slow: >-
    Keep only the list of chairs. Go through it whenever a certain person is needed.
  pattern: >-
    Removing from the end of a list is easy, and removing from the middle is not. But if the order does not matter, the last item can take the free place, and then the end is removed.
  build: >-
    When somebody comes who is not there yet, add them to the end of the list, and write the chair into the map. When somebody leaves, look up the chair, and take the last person off the list. If this is someone else, put them on the free chair and change their entry in the map. Then delete the person who left from the map. For a question, look into the list.
  corners: >-
    The person who leaves can be the one on the last chair. Then nobody moves. Somebody who is already there does not come again, and nobody can leave without being there. A question can be about an empty chair.
complexity:
  time: O(n)
  space: O(n)
  why: Each event needs a fixed number of steps in the list and the map.
method:
  name: A list and a map that know each other
  spot:
    - Things are found by name and by place
    - Things come and go all the time
    - The order may change
  steps:
    - Keep the things in a list without gaps.
    - Keep the place of each thing in a map.
    - To remove one, let the last one take its place.
    - Change both the list and the map.
  why: >-
    Two sentences are true after every event. The list has no gaps, and for each person, the map holds exactly the chair on which the list has this person. When somebody comes, both get the same new entry at the end. When somebody leaves, the map says where they sit. The last person goes there in the list, and the map gets the same new chair for them. All other people keep their chairs, so their entries stay right. The list becomes one shorter at the end, so it still has no gaps. Since both sentences always hold, each look into the list or into the map gives the right answer.
ways:
  - name: Only a list
    time: O(n²)
    note: Search for the person each time. Good for testing.
  - name: List and map
    time: O(n)
    note: Each event takes a few steps, no matter how many people there are.
  - name: Sorted tree
    time: O(n log n)
    note: If the order must be kept, use a tree that can find the item at a place. This is more than you need here.
tips:
  - If the order does not matter, never move many items. Let the last one fill the gap.
  - With two structures, write down for each event what changes in both of them.
  - The same trick makes it possible to choose a random item from a set quickly. That is what the original task asks for.
twists:
  - change: The others move up by one chair, so the order stays the same.
    then: This is much harder. Use a Fenwick tree that counts the people who are left, and find the one at a place by walking down.
  - change: The same person can be there several times.
    then: Keep for each person a set of chairs, and remove any one of them.
  - change: A random person should be chosen, each one with the same chance.
    then: Choose a random chair number. This works because the list has no gaps.
practice:
  name: Insert Delete GetRandom O(1)
  url: https://leetcode.com/problems/insert-delete-getrandom-o1/
bug:
  hints:
    - In the samples, nobody has to move to another chair.
    - Three people come, and the first one leaves. The last one moves to chair 1 and leaves as well. Which chair does the map know for this person?
  broken: 'places.set(last, chairs.length)'
  fixed: 'places.set(last, place)'
  why: The person from the last chair now sits in the gap. The broken line keeps the old chair, so the next change happens at a wrong place.
---
In a waiting room, the chairs stand in one long row and have the numbers `1`, `2`, `3` and so on. The people fill them without gaps.

There are `n` events of three kinds:

- `1 x`: person `x` comes in and takes the first free chair. If `x` is already in the room, nothing happens.
- `2 x`: person `x` leaves. Then the person on the last used chair moves to the free chair, so that there is no gap again. If `x` is not in the room, nothing happens.
- `3 i`: somebody asks who sits on chair `i` at this moment.

At the beginning, the room is empty. Answer all the questions.

## Input

The first line has `n`. Each of the next `n` lines has one event.

## Output

For each event of the third kind, print the number of the person on this chair, or `0` if it is empty. Print each answer on a line of its own.

## Limits

- `1 ≤ n ≤ 200,000`
- all people have numbers from `1` to `1,000,000,000`
- `1 ≤ i ≤ n`
- there is at least one question
