---
title: Part of the parade turns round
level: medium
topic: linked-lists
added: 2027-01-02T14:12:00+06:00
summary: Elephants walk in a chain. Turn the part from place a to place b around, and keep the rest.
time: 1
memory: 256
samples: 2
notes:
  - The elephants walk in the order 2, 3, 5, 4, 1. The places 2 and 3 change, so the new order is 2, 5, 3, 4, 1.
  - The part has only one elephant, so nothing changes.
hints:
  - Write the order of the elephants on paper, and turn a part around. Which elephants hold another tail after this? And which ones do not change at all?
  - Put an imaginary elephant with the number 0 in front of the first one. Why does this help if the part begins at place 1?
  - Stand in front of the part. Take the elephant behind the first one of the part, and move it to the front of the part. What happens if you do this again and again?
quiz:
  options: [stacks, two-pointers, strings]
  tell: >-
    You only know who comes after each one. A part changes its order, and only a few links have to be set again.
thinking:
  limits: >-
    There are up to 200,000 elephants, so each of them may be moved only once or twice.
  slow: >-
    Write the whole order into a list, turn the part around there, and make all links new.
  pattern: >-
    Moving the next item to the front of a part, again and again, turns the whole part around.
  build: >-
    Use the number 0 as an imaginary elephant in front of the first one. Walk a - 1 steps from there, and you stand just before the part. The first elephant of the part will be its last one at the end, so remember it. Now do the same thing b - a times. Take the elephant behind the remembered one out of the chain, and put it directly behind the place where you stand. The remembered elephant then holds the tail of the next one that has not moved yet.
  corners: >-
    If a is 1, the parade gets a new first elephant. If b is n, the remembered elephant becomes the last one of all. If a and b are equal, there is nothing to do.
complexity:
  time: O(n)
  space: O(1)
  why: You walk to the part once, and then each elephant of the part moves once.
method:
  name: Move the next one to the front
  spot:
    - A chain with links in one direction
    - Only a part of it should turn around
    - The rest keeps its order
  steps:
    - Add an imaginary item in front.
    - Stop just before the part.
    - Take out the item after the old first one.
    - Put it at the front of the part, and repeat.
  why: >-
    After some rounds, the part looks like this. At the front are the elephants that have moved, in the opposite order. Then comes the remembered elephant, and after it all others in their old order. This is true at the beginning, when nobody has moved. In each round, the elephant right behind the remembered one goes to the very front. It was behind all moved ones before, so now it is in front of them, and this is the opposite order again. After b minus a rounds, all others of the part are in front of the remembered elephant, so the whole part is turned around. Nobody outside of the part is touched, except that the elephant before it gets a new follower.
ways:
  - name: Write a list
    time: O(n)
    note: Easy and good for testing. It needs extra memory for all elephants.
  - name: Turn each link around
    time: O(n)
    note: Walk through the part and let each one point to the one before it. At the end, join both ends with the rest.
  - name: Move to the front
    time: O(n)
    note: Three links change in each round, and the chain is complete after every round.
tips:
  - An imaginary item in front of a chain removes the special case for the first item.
  - Draw the links before and after one step. Then write the code in an order in which no link is lost.
  - Test with parts of length 1, 2 and 3. Many mistakes only show up with 3.
twists:
  - change: Many parts are turned around, one after the other.
    then: With very many parts, use a tree with random ranks that can turn whole branches.
  - change: The chain has links in both directions.
    then: Change the link to the one before too, in the same steps.
  - change: Only the elephants at odd places in the part change their order.
    then: Take them out into a chain of their own, turn this chain around, and put them back in turn.
practice:
  name: Reverse Linked List II
  url: https://leetcode.com/problems/reverse-linked-list-ii/
bug:
  hints:
    - In the samples, the part has at most two elephants.
    - Turn a part with three elephants around. Where does the third one go in the broken code?
  broken: 'next[moved] = last'
  fixed: 'next[moved] = next[before]'
  why: The moved elephant must go in front of all that have moved before. The broken line puts it directly in front of the remembered one, and the others get lost.
---
In a parade, `n` elephants walk in a chain. They have numbers from `1` to `n`. Each elephant is followed by another one that holds its tail, and nobody follows the last one.

Now the part from place `a` to place `b` turns round. The elephant at place `b` comes first in this part, then the one that was before it, and so on. The elephants before and after this part keep their order.

Print the new chain. Try to change only a few links in each step.

## Input

The first line has `n`, `a`, `b` and the number of the first elephant. The second line has `n` numbers. Number `i` says which elephant follows elephant `i`, or `0` if there is none.

## Output

Print the number of the new first elephant. On the next line, print `n` numbers in the same form as in the input: who follows elephant `1`, elephant `2`, and so on.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ a ≤ b ≤ n`
- all elephants are in the chain
