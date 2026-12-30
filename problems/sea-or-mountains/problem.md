---
title: Sea or mountains
level: medium
topic: queues
added: 2026-12-30T08:20:00+06:00
summary: Around the table, everybody may take one vote away from somebody else. Who decides where the trip goes?
time: 1
memory: 256
samples: 2
notes:
  - The first person takes the vote of the second one. Then the third person has nobody left to stop, and all votes are for the sea.
  - Person 1 stops person 2, and person 3 stops person 4. In the next round, person 1 stops person 3, and only a vote for the mountains is left.
hints:
  - It is your turn, and you may take one vote away. Whose vote is the most dangerous for you?
  - It is the vote of the next opponent who would have a turn. All others can still be stopped later. So what do you need to find quickly, again and again?
  - You need the next person on each side. Keep one queue for each side with the times of their turns. Compare the two at the front. The earlier one stays in the game and gets a new turn one round later, and the other one is out.
quiz:
  options: [stacks, number-theory, tries]
  tell: >-
    People have turns in a fixed order, and whoever has had a turn goes to the back and waits for the next round.
thinking:
  limits: >-
    There are up to 200,000 people. If each one searches the whole table for the next opponent, this takes up to 40 billion steps.
  slow: >-
    Go around the table. At each turn, look for the next opponent who still has a vote, and remove this person from the list.
  pattern: >-
    Only the next one on each side matters at any time. And those who have had their turn come back in the same order, just one round later.
  build: >-
    Put the places of all people who want the sea into one queue, and those who want the mountains into another one. While both have somebody, take the first one of each. The smaller number has the earlier turn and takes the vote of the other. Put this number plus n at the back of its own queue. The side that is left at the end decides.
  corners: >-
    If all want the same from the start, nothing has to happen. The new number must be larger by n, or the order of the turns gets lost. With one person, this person decides.
complexity:
  time: O(n)
  space: O(n)
  why: Each comparison takes one person out for good, so there are fewer than n of them. Each one also adds one number to a queue.
method:
  name: Two queues of turns
  spot:
    - Two sides act in turns around a circle
    - Each action removes somebody from the other side
    - The next one on each side is all that matters
  steps:
    - Give each person the time of the next turn.
    - Keep a queue for each side.
    - Compare the two at the front, and remove the later one.
    - Send the earlier one to the back, one round later.
  why: >-
    Suppose that you want the sea, and it is your turn. If you take the vote of a later opponent, the next opponent takes away one of your side first. If you take the next one, this turn never happens, and the later one is still there with the same rights as before. So it is never worse to stop the next one, and you can change any plan into this one step by step. With this rule, the front persons of the two queues always meet each other, and the queues stay in the order of their turns, because each new number is larger than all numbers in its queue.
ways:
  - name: Search around the table
    time: O(n²)
    note: Do exactly what the story says. Good for a few thousand people.
  - name: Two queues of turns
    time: O(n)
    note: Each comparison ends the game for one person.
  - name: One queue and a balance
    time: O(n)
    note: Count how many votes each side still has to take away. A person whose side is behind is stopped at once, and the others go to the back.
tips:
  - If a process goes around in a circle, add n to a place to get the same place in the next round.
  - Do not take items out of the front of a normal array one by one. Use a number for the front.
  - In such games, first ask which single opponent hurts you the most.
twists:
  - change: Print how many people still have a vote at the end.
    then: This number depends on how they play, so the task needs a clear rule. With the rule of the next opponent, it is the size of the queue that is left.
  - change: There are three wishes in place of two.
    then: Then it is not clear any more whom to stop, because two sides can help each other. The simple rule fails.
  - change: Everybody may take two votes away.
    then: The same idea works. The front of one queue removes the first two of the other one.
practice:
  name: Dota2 Senate
  url: https://leetcode.com/problems/dota2-senate/
bug:
  hints:
    - In the samples, the person who begins is on the side that wins.
    - Three people sit at the table with the wishes S, M and M. The first one stops the second one. Who has the next turn?
  broken: '(one < other ? sea : mountains).push(Math.min(one, other))'
  fixed: '(one < other ? sea : mountains).push(Math.min(one, other) + n)'
  why: The broken line gives the next turn in the same round again. So the first person has one turn after the other and stops everybody, while the others never act.
---
A group of `n` friends sits at a round table and plans a trip. Some want to go to the sea, and the others want to go to the mountains. At the start, everybody has a vote.

They go around the table, beginning with person `1`, round after round. If it is your turn and you still have your vote, you may take the vote of one other person away. This person cannot do anything from then on, now or in later rounds.

As soon as all votes that are left are for the same place, the trip goes there. Everybody wants to win and plays as well as possible, together with all who have the same wish.

Where does the trip go?

## Input

One line with a letter for each person, from person `1` to person `n`. The letter `S` stands for the sea and `M` for the mountains.

## Output

Print `sea` or `mountains`.

## Limits

- there are from `1` to `200,000` people
