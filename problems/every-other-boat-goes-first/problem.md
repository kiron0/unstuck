---
title: Every other boat goes first
level: easy
topic: linked-lists
added: 2027-01-01T17:10:00+06:00
summary: Boats hang on ropes in one long chain. Put every second boat at the end, only by tying ropes again.
time: 1
memory: 256
samples: 2
notes:
  - The chain is 2, 5, 1, 3, 4. The places 1, 3 and 5 have the boats 2, 1 and 4. The places 2 and 4 have the boats 5 and 3. So the new chain is 2, 1, 4, 5, 3.
  - The chain is 3, 1, 2. Boat 1 is at the second place and goes to the end.
hints:
  - Follow the chain and give the boats to two groups in turn. What do you need to remember about each group so that you can add a boat quickly?
  - It is enough to know the last boat of each group. Which boat comes after the last one of the first group, if you look at the last one of the second group?
  - The next boat of a group is always the one behind the last boat of the other group. Tie it, move on, and do the same for the other group. At the end, tie the start of the second group behind the first one.
quiz:
  options: [queues, two-pointers, stacks]
  tell: >-
    Only the links between neighbours are given, and the order has to change. You can sort the boats into two chains by changing links, without moving anything.
thinking:
  limits: >-
    There are up to 200,000 boats. One walk along the chain is enough, and only a few numbers must be remembered.
  slow: >-
    Write all boats into a list, pick the places 1, 3, 5 and so on, and then the others. This is fast too, but it needs a second list. Going from the front for every boat would be slow.
  pattern: >-
    Each boat stays behind a boat from its own group. So the chain splits into two chains that grow at their ends, and both keep the old order.
  build: >-
    Keep the last boat of the odd places and the last boat of the even places, and remember the first even one. While there is a boat behind the last even one, tie it behind the last odd one. Then the boat behind this one belongs to the even places, so tie it there. At the end, tie the first even boat behind the last odd one.
  corners: >-
    With one boat or two boats, nothing changes. The number of boats can be odd or even, so the last boat can belong to either group. The very last boat must have nothing behind it, or the chain becomes a ring.
complexity:
  time: O(n)
  space: O(1)
  why: Each boat is tied once, and only three boats are remembered besides the links of the chain.
method:
  name: Split a chain into two that grow in turn
  spot:
    - Items hang together only by links
    - They are sorted into groups by their place
    - The old order stays inside of each group
  steps:
    - Remember the last item of each group.
    - Tie the next item to its own group.
    - Change to the other group.
    - Join both chains at the end.
  why: >-
    Before each round, the boats up to the last even one are already in two correct chains, and the rest of the old chain hangs behind the last even boat. The boat after it has an odd place, so it belongs behind the last odd boat. The one after that has an even place again. After both ropes are tied, the same sentence is true with two more boats. The round stops when no boat is left or when the last boat went to the odd places. In both cases, the rope of the last even boat leads to nothing, so the chain ends there after both parts are joined.
ways:
  - name: Two lists
    time: O(n)
    note: Easy to write, with room for all boats twice.
  - name: Take out and add at the end
    time: O(n)
    note: Move every second boat to the end of the whole chain. This works too, but you must count so that you stop at the right time.
  - name: Two chains that grow in turn
    time: O(n)
    note: No extra room and no counting.
tips:
  - Draw a chain with four boats and one with five. Most mistakes show up in only one of the two.
  - Before you change a link, ask who else still needs it.
  - Remember the start of the second group at the beginning. Later it cannot be found any more.
twists:
  - change: The boats with an odd number go first, not the ones at odd places.
    then: Use two chains with an imaginary first boat each, and look at the number of each boat.
  - change: The boats are sorted into k groups, by their place modulo k.
    then: Keep the first and the last boat of each group in two short lists, and join all groups at the end.
  - change: The second group should come in reverse order.
    then: Tie each boat of the second group in front of the group and not behind it.
practice:
  name: Odd Even Linked List
  url: https://leetcode.com/problems/odd-even-linked-list/
bug:
  hints:
    - Both samples have an odd number of boats. Try a chain with four of them.
    - In the last round with four boats, nobody is left behind the last even boat. Which boat does the broken code tie then?
  broken: 'while (even !== 0) {'
  fixed: 'while (even !== 0 && next[even] !== 0) {'
  why: If the last boat has an even place, no odd boat comes after it. The broken loop makes one more round with the boat number 0, and the second group gets lost.
---
On a lake, `n` boats hang together in one long chain. They have numbers from `1` to `n`. Each boat has a rope to the boat behind it, and the last boat has nothing behind it.

The captain wants a new order. First come the boats that are now at the places 1, 3, 5 and so on. After them come the boats from the places 2, 4, 6 and so on. Inside of both groups, the order stays the same.

Print the new chain. Try to do it only by tying the ropes again.

## Input

The first line has `n` and the number of the first boat. The second line has `n` numbers. Number `i` says which boat is behind boat `i`, or `0` if there is none.

## Output

Print the number of the new first boat. On the next line, print `n` numbers in the same form as in the input: who is behind boat `1`, behind boat `2`, and so on.

## Limits

- `1 ≤ n ≤ 200,000`
- all boats are in the chain
