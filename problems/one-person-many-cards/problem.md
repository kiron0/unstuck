---
title: One person, many cards
level: medium
topic: union-find
added: 2026-12-29T22:17:00+06:00
summary: Some people have several cards of the same shop. Shared contacts give them away. How many people are there really?
time: 2
memory: 256
samples: 2
notes:
  - The cards 1 and 3 share the contact mia. So there are two people, and one of them has the three contacts mia, m7 and mia2.
  - No contact is on two cards, so each card belongs to another person. Each one has a single contact.
hints:
  - Two cards with the same contact belong together. What happens if card 1 shares a contact with card 2, and card 2 shares another one with card 3?
  - All three belong to the same person. So you need groups that can be joined at any time. For each contact, which cards do you have to join?
  - It is enough to remember the first card for each contact. When the contact appears again, join the new card with this first one. At the end, count the groups, and count the different contacts in each group.
quiz:
  options: [binary-search, segment-trees, two-pointers]
  tell: >-
    Things belong together if there is a chain of shared marks between them, and you only need to know who is in the same group.
thinking:
  limits: >-
    There are up to 100,000 cards with 200,000 contacts in total. To compare each card with all others would take billions of steps.
  slow: >-
    Compare each two cards, and join them if they share a contact. Repeat this until nothing changes any more.
  pattern: >-
    Groups that only grow and join are the task of a union-find structure. The contacts are only the reason to join two cards, so they do not have to be in the groups themselves.
  build: >-
    Begin with one group for each card. Go through the cards and their contacts. If a contact is new, save this card for it in a map. If it is known, join the group of this card with the group of the saved card. At the end, the number of cards that lead their own group is the number of people. For the contacts, go through the map, and count each contact for the leader of its card.
  corners: >-
    When you join, you must join the leaders of both groups, and not the cards themselves. A person with one card counts as well. Count each contact only once, even if it is on many cards. Go through the map for this, because it has each contact exactly once.
complexity:
  time: O(s)
  space: O(s)
  why: Here s is the length of all contacts together. Each contact needs one step in the map and an almost constant step in the groups.
method:
  name: Join by shared marks
  spot:
    - Items belong together if they share something
    - Chains of shared things count, too
    - Only the final groups are interesting
  steps:
    - Give each item its own group.
    - Remember one item for each mark.
    - When a mark appears again, join the two items.
    - Count or collect by the leader of each group.
  why: >-
    If two cards share a contact, both are joined with the first card that has it, so they are in the same group. A chain of such cards ends in one group as well, because joining groups keeps all their members together. On the other hand, two groups are only joined because of a shared contact, so nobody gets into a group without a reason. That is why the groups are exactly the people.
ways:
  - name: Compare all pairs
    time: O(n²)
    note: For checking.
  - name: Search through a graph
    time: O(s)
    note: Connect each card with its contacts, and walk from card to card. Also fast, but it needs lists in both directions.
  - name: Union-find with a map
    time: O(s)
    note: Short, and it also works if new cards keep coming.
tips:
  - The number of people is n minus the number of successful joins. So you can count while you read.
  - Never compare names of people for this. Two people can have the same name.
  - Shorten the ways while you search for a leader. One line is enough to keep all ways short.
twists:
  - change: Print all contacts of each person in alphabetical order.
    then: Collect the contacts by leader, and sort each list.
  - change: Cards arrive one after another, and after each one you want to know the number of people.
    then: The same program can print it at once, because groups only get joined.
  - change: Two cards only belong together if they share at least two contacts.
    then: Count shared contacts for pairs of cards. This can get large if one contact is on many cards.
practice:
  name: Accounts Merge
  url: https://leetcode.com/problems/accounts-merge/
bug:
  hints:
    - In the samples, no card shares contacts with two different people.
    - A card has one contact of an older card and one contact of another older card. Are all three together after both joins?
  broken: 'else above[card] = find(owner)'
  fixed: 'else above[find(card)] = find(owner)'
  why: The broken line moves only the card itself. If the card is already in a group, it leaves this group, and the others stay behind.
---
A shop has given out `n` cards. For each card, people wrote down one or more contacts, such as a user name or a short phone number.

Some people have several cards. If two cards have a contact in common, they belong to the same person. This also works over several cards. If the first card has something in common with the second one, and the second one with the third one, all three belong to one person. All other cards belong to different people.

How many people are there, and how many different contacts does the person with the most contacts have?

## Input

The first line has `n`. Each of the next `n` lines has the contacts of one card, separated by spaces.

## Output

Print the number of people, and the largest number of different contacts of one person.

## Limits

- `1 ≤ n ≤ 100,000`
- each contact has from `1` to `10` characters, small letters from `a` to `z` or digits
- each card has at least one contact and none twice, and there are at most `200,000` contacts on all cards together
