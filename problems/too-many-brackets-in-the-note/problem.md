---
title: Too many brackets in the note
level: hard
topic: backtracking
added: 2027-01-02T18:20:00+06:00
summary: Take out as few brackets as possible until all of them match. List all different results.
time: 1
memory: 256
samples: 2
notes:
  - One closing bracket is too many. You can take out the first one or the second one, and the two results are different.
  - Both brackets have to go.
hints:
  - How many brackets must go at least? Can you find out with one walk through the text, and can you tell how many of each kind?
  - Go through the text letter by letter. At each bracket, you either keep it or take it out. When is it useless to go on?
  - If several equal brackets stand side by side, it does not matter which of them you take out. How can you avoid the same result twice?
quiz:
  options: [stacks, strings, dynamic-programming]
  tell: >-
    All results are wanted, not only their number. At each place, there are two choices, and hopeless ways can be left early.
thinking:
  limits: >-
    There are at most 20 brackets, so there are at most about 1,000,000 ways to keep or remove them. Most of these ways can be stopped early.
  slow: >-
    Try each set of brackets to take out, and test each result.
  pattern: >-
    The smallest number of removals is known from a simple count. So the search only needs to spend exactly these removals, and never more.
  build: >-
    First count the extra brackets. Walk through the text with a counter for open brackets. A closing bracket without an open one is extra, and all brackets that are still open at the end are extra too. Now go through the text again with a search. Keep the text so far, the number of open brackets, and how many of each kind still have to go. At a letter, just keep it. At a bracket, first try to take it out, if one of its kind still has to go. Then try to keep it. A closing bracket can be kept only if something is open. In a row of equal brackets, take out only the first ones. So after you have kept a bracket, you may not take out an equal one directly behind it.
  corners: >-
    Letters are never removed. Different removals can lead to the same text, and it must be listed only once. If the text is fine from the beginning, the only result is the text itself.
complexity:
  time: O(2ᵏ × n)
  space: O(n + size of the output)
  why: Here k is the number of brackets. The limits for both kinds stop most ways early.
method:
  name: Count first, then search with a budget
  spot:
    - All best results must be listed
    - The best number is easy to compute
    - Equal neighbours cause equal results
  steps:
    - Count how many of each kind must go.
    - Walk through the text and choose.
    - Stop if a choice cannot work.
    - In equal runs, remove only from the front.
  why: >-
    Each closing bracket that finds nothing open forces one removal of a closing bracket at this place or before it. At the end, each open bracket that finds no partner forces one removal of an opening bracket. These forced removals are also enough, so their number is the smallest one, and each best result removes exactly so many of each kind. The search tries all ways to spend this budget, so no result is missed. At the end, the counter is at 0, because exactly the extra ones are gone, and it was never below 0, because this was tested at each step. Now to the doubles. Taking out brackets from a run of equal ones gives the same text if the number is the same. The rule allows only one way for each number, which is to take out the first ones. And two results that differ in the number for some run are really different texts.
ways:
  - name: All sets of brackets
    time: O(2ᵏ × n)
    note: Good for testing. Use a set to remove doubles.
  - name: Level by level
    time: O(2ᵏ × n)
    note: Take out one bracket in all possible ways, then two, and so on. Stop at the first level with a good text.
  - name: Search with a budget
    time: O(2ᵏ × n)
    note: The same worst case, but it visits only a small part of it.
tips:
  - Before you search for all best results, compute how good the best result is.
  - Stop a way as soon as it cannot be saved, here when a closing bracket has no partner.
  - If equal items stand side by side, fix which of them you choose first.
twists:
  - change: You only need one result.
    then: No search is needed. Remove each closing bracket without a partner, and at the end the last open ones.
  - change: You only need the number of results.
    then: Count with a table for the place, the open brackets and the removals so far. Treat each run of equal brackets as one step.
  - change: There are also square brackets.
    then: Then the kinds must fit to each other, and a counter is not enough. Keep a stack of open brackets.
practice:
  name: Remove Invalid Parentheses
  url: https://leetcode.com/problems/remove-invalid-parentheses/
bug:
  hints:
    - In the samples, no two equal brackets stand side by side.
    - Look at the text a()). Which brackets can go, and what does the text look like then?
  broken: 'const mayRemove = true'
  fixed: 'const mayRemove = !(keptBefore && text[place - 1] === letter)'
  why: If two equal brackets stand side by side, taking out the first or the second one gives the same text. The broken line lists this text twice.
---
In a note, there are small letters and round brackets. But the brackets do not match. In a correct text, each closing bracket has its own opening bracket somewhere before it, and each opening bracket has its own closing bracket somewhere behind it.

You want to correct the note. You may take out brackets, but no letters, and you want to take out as few brackets as possible.

Often there are several ways to do this. Find all different texts that can come out.

## Input

One line with the note. It has no spaces.

## Output

First print the number of different texts. Then print all of them, one in each line. Sort them like words in a dictionary, where `(` comes before `)`, and both come before all letters.

## Limits

- the note has from `1` to `25` characters
- there is at least one letter, and there are at most `20` brackets
