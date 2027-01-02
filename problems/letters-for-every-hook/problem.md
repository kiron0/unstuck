---
title: Letters for every hook
level: hard
topic: matching
added: 2027-01-02T06:12:00+06:00
summary: Each hook on a wall only holds some of the letters. What is the first word in the dictionary that fits?
time: 2
memory: 256
samples: 2
notes:
  - The last hook only holds "b" or "d", so one of these two letters must stay until the end. The word "abcd" does this.
  - Hook 1 and hook 2 only hold "c", but there is only one "c".
hints:
  - The first letter should be as small as possible. When is a letter a bad choice, even if the first hook can hold it?
  - After you have chosen a letter, you need to know if the rest can still be finished. You do not need the rest itself. Look at a few kinds of letters, for example a and c. How many hooks must be left for them?
  - There is a rule for this. All letters can find a hook exactly if, for each set of kinds, the hooks that hold at least one of them are at least as many as the letters of these kinds. How many sets of kinds are there?
quiz:
  options: [greedy, strings, bitmask-dp]
  tell: >-
    Two sides have to be paired completely, and not every pair is allowed. The question after each step is only if a complete pairing still exists.
thinking:
  limits: >-
    There are up to 100,000 hooks, but only 6 kinds of letters. So there are just 63 sets of kinds, and a few steps for each set and each hook are fine.
  slow: >-
    Try all orders of the letters, from the first word in the dictionary on, and stop when one fits.
  pattern: >-
    Choose the letters from left to right, always the smallest one that does not spoil the rest. The check for the rest only needs to look at sets of kinds.
  build: >-
    For each set of kinds, keep the spare hooks. This is the number of open hooks that hold at least one of these kinds, minus the number of letters of these kinds that are left. If a number is negative at the start, it is impossible. Now go from hook to hook. If you put a letter on a hook, some sets lose a spare hook. These are the sets that do not have this letter, but have another kind that this hook could hold. So the letter is fine if all of these sets have at least one spare hook. Take the smallest letter that is fine, and lower the numbers.
  corners: >-
    A letter must also still be there. Sets that have the chosen letter lose a hook and a letter at the same time, so nothing changes for them. If everything fits at the start, there is always a letter that is fine for the next hook.
complexity:
  time: O(n × k × 2ᵏ)
  space: O(n + 2ᵏ)
  why: With k = 6 kinds, each hook tries at most 6 letters, and each try looks at no more than 31 sets.
method:
  name: Smallest first, with a check for the rest
  spot:
    - The first possible result in order is asked
    - Everything must be paired completely
    - One side has only a few kinds
  steps:
    - Keep the spare places for each set of kinds.
    - Go from left to right.
    - Try the kinds from small to large.
    - Take the first one that leaves no set short.
  why: >-
    If some kinds have more letters than there are hooks for them, it is clear that they cannot all find a place. The other direction is a famous rule by Philip Hall. If every set of kinds has enough hooks, there is a complete pairing. So the check with all sets says exactly if the rest can be finished. The word is built from left to right. At each hook, a smaller letter would be better than anything that follows, and a letter that passes the check can always be completed. So taking the smallest letter that passes gives the first word in the dictionary.
ways:
  - name: All orders
    time: far too much
    note: For words with up to 7 letters. Good for testing.
  - name: A new flow for each try
    time: O(n² × k)
    note: Check with a flow from kinds to hooks if the rest can be finished. This is right, but too slow for long words.
  - name: Numbers for all sets of kinds
    time: O(n × k × 2ᵏ)
    note: The check is a few comparisons.
tips:
  - For the first result in order, go from left to right and ask each time if the rest can be finished.
  - A complete pairing exists exactly if no group is larger than the number of its possible partners.
  - If one side has only a few kinds, look at all sets of kinds.
twists:
  - change: There are 26 kinds of letters.
    then: Then there are too many sets. Keep a complete pairing, and repair it with a chain of swaps after each choice.
  - change: The hooks may stay empty, and there are fewer letters than hooks.
    then: Add letters of a new kind for the empty hooks. Each hook can hold them.
  - change: Any complete word is fine.
    then: One flow between 6 kinds and at most 63 kinds of hooks is enough.
practice:
  name: Allowed Letters
  url: https://codeforces.com/problemset/problem/1009/G
bug:
  hints:
    - In the samples, it never hurts to take the smallest letter that is there.
    - Take the letters "ab". The first hook holds both of them, and the second one only "a". What must be on the first hook?
  broken: 'hurt.every((set) => spare[set] >= 0)'
  fixed: 'hurt.every((set) => spare[set] > 0)'
  why: Each of these sets is about to lose one hook. With 0 spare hooks, it would have too few after that, so at least one spare hook is needed.
---
On a wall, there are `n` hooks in a row, and you have `n` letters made of wood. Each of them is one of the letters `a` to `f`.

You want to hang one letter on each hook, and then the letters form a word. But the hooks are different, and each one can only hold some kinds of letters.

Of all words that you can form in this way, find the one that comes first in a dictionary.

## Input

The first line has `n`. The second line has the `n` letters that you have. Then `n` lines follow. Line `i` has all kinds of letters that hook `i` can hold, in alphabetical order.

## Output

Print the word that comes first in a dictionary. If it is not possible to use all hooks, print `impossible`.

## Limits

- `1 ≤ n ≤ 100,000`
- each hook can hold at least one kind of letter
