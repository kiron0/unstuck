---
title: One narrow door
level: medium
topic: queues
added: 2027-01-02T18:12:00+06:00
summary: Only one person per second fits through the door. Who goes first, those who come in or those who leave?
time: 1
memory: 256
samples: 2
notes:
  - At second 1, the door was not used before, so person 2 leaves first. At second 2, person 3 leaves, because the last one left too. Then persons 1 and 4 come in.
  - Person 2 leaves at second 0. After this, nobody else wants to leave, so persons 1 and 3 come in.
hints:
  - Put those who want in and those who want out into two lines. Who is the only important person in each line?
  - What do you have to remember about the past to decide who is next?
  - The times can be very large. What happens if both lines are empty for a long time? And what does this do to the rule?
quiz:
  options: [two-pointers, heaps, greedy]
  tell: >-
    People wait, and in each line, who comes first also goes first. A rule only chooses between the fronts of two lines.
thinking:
  limits: >-
    There are up to 200,000 people, and the times go up to 1,000,000,000. So you can take a few steps for each person, but not one step for each second.
  slow: >-
    Go through each second. Look at all people who are waiting, and choose the right one.
  pattern: >-
    Inside of a line, the order never changes. So at each moment, only the two people at the front can be next.
  build: >-
    Make two lines in the order of arrival. Keep the present second, and remember when the door was used last and in which direction. In each step, see which front persons have already arrived. If nobody has, jump to the next arrival. If only one side has somebody, this side goes. If both have, look at the door. If it was used exactly one second ago, the same direction goes on. If not, the one who leaves goes first. Write down the second, and add 1 to the time.
  corners: >-
    After a pause, the last direction does not count any more. Somebody who arrives at second t can use the door at second t. Many people can arrive at the same time, and then the smaller number is in front.
complexity:
  time: O(n)
  space: O(n)
  why: Each step lets one person through, and there is at most one jump before each person.
method:
  name: Two lines and a jumping clock
  spot:
    - Several lines share one place
    - A rule decides between the fronts
    - Long times without any event
  steps:
    - Make one line for each kind.
    - See whose front has arrived.
    - Apply the rule to the fronts.
    - Jump over times when nobody waits.
  why: >-
    The program does exactly what the rule says, so only two things need a reason. The first one is that it looks only at the two fronts. Behind the front, everybody came later or at the same time with a larger number, so the rule never prefers them to the front person. The second one is the jump. If nobody is waiting, nothing can happen until the next arrival. So all these seconds are the same, and the door is not used in any of them. The jump skips at least one second without use. This is why the stored second of the last use is then not the one right before, and the rule for an unused door is applied, as it should be.
ways:
  - name: Second by second
    time: O(largest time + n)
    note: Good for testing with small times.
  - name: Two lines and jumps
    time: O(n)
    note: The number of seconds does not matter.
tips:
  - When you play out a process, ask what the smallest memory is that the next decision needs.
  - Do not count seconds if nothing happens. Jump to the next event.
  - Store when something happened last. Then a pause is seen by itself.
twists:
  - change: Two people fit through the door at the same time, if they go in the same direction.
    then: Let up to two from the chosen line go in each step.
  - change: Each person needs an own number of seconds.
    then: Add this number to the time in place of 1. The rest stays.
  - change: The line with more waiting people goes first.
    then: Now you need the number of waiting people on each side. Let arrivals join a real line when the clock reaches them.
practice:
  name: Time Taken to Cross the Door
  url: https://leetcode.com/problems/time-taken-to-cross-the-door/
bug:
  hints:
    - In the samples, the door is never unused between two people.
    - Let one person come in at second 0. At second 5, one wants in and one wants out. Who is first?
  broken: 'const favoured = lastUse >= 0 ? lastSide : out'
  fixed: 'const favoured = lastUse === time - 1 ? lastSide : out'
  why: The last direction counts only if the door was used one second ago. The broken line still uses it after a long pause.
---
An old library has one narrow door. In each second, at most one person can go through it, either in or out.

There are `n` people. Person `i` comes to the door at second `t`, and wants to go in or out. As soon as somebody is at the door, this person waits until it is their turn. At each second, these rules decide:

- If only people of one direction are waiting, one of them goes.
- If people of both directions are waiting and the door was used in the second before, the same direction goes again.
- If people of both directions are waiting and the door was not used in the second before, somebody goes out.
- In the same direction, the one who came first goes first. If they came at the same time, the one with the smaller number goes first.

At which second does each person go through the door?

## Input

The first line has `n`. The second line has the `n` seconds at which the people come, from small to large. The third line has `n` numbers, 0 for in and 1 for out.

## Output

Print `n` numbers in one line, the second for each person.

## Limits

- `1 ≤ n ≤ 200,000`
- the seconds are from `0` to `1,000,000,000`
