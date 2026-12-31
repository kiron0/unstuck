---
title: The lightest crate on the pile
level: easy
topic: stacks
added: 2026-12-31T04:20:00+06:00
summary: A crane puts crates on a pile and takes them off again. Say at any moment which weight is the smallest.
time: 1
memory: 256
samples: 2
notes:
  - After the crate with 3 is gone, the lightest one is the crate with 5 again. The crate with 8 lies on top of it.
  - After the only crate is gone, there is nothing left to weigh.
hints:
  - When a new crate comes, it is easy to update the smallest weight. When is it hard?
  - If the lightest crate is taken away, you need the smallest weight from before it came. Did you know this weight once?
  - Keep a second pile with the smallest weights. Put a weight on it only if it is not larger than the last one there. When this weight leaves the main pile, remove it from the second pile as well.
quiz:
  options: [heaps, queues, segment-trees]
  tell: >-
    Things come and go only at the top. So every state that comes back is a state that you have already seen.
thinking:
  limits: >-
    There can be 200,000 lines. If you look at the whole pile for each question, this can take 100,000 × 100,000 steps. Each line should take only a few steps.
  slow: >-
    Keep the pile as a list and look for the smallest weight each time someone asks. This is fine for a few thousand lines.
  pattern: >-
    A crate can only be the lightest one while no lighter crate lies above it. And if a lighter one lies above it, that one also leaves earlier. So the smallest weights come back in reverse order, which is again a pile.
  build: >-
    Use one pile for all crates and one for the smallest weights. A new crate goes on the first pile. If the second pile is empty or its last weight is not smaller than the new one, the new weight goes there too. When a crate is taken, compare its weight with the last one on the second pile. If they are equal, remove it there as well. The answer to a question is always the last weight on the second pile.
  corners: >-
    Several crates can have the same smallest weight. Each of them must be on the second pile, because the others are still there after one is taken. If the pile is empty, print none.
complexity:
  time: O(n)
  space: O(n)
  why: Each crate is put on both piles at most once and removed at most once.
method:
  name: Pile with a memory of the best value
  spot:
    - Changes only at one end
    - The best value is wanted at any time
    - The best item can be removed
  steps:
    - Keep a second pile for the best values.
    - Add to it if the new item is at least as good.
    - Remove from it when that item leaves.
    - Read the answer from its top.
  why: >-
    The weights on the second pile never get larger from the bottom to the top, and the last one is the smallest weight of the whole pile. A heavier crate does not change this, neither when it comes nor when it leaves. If the last weight of the second pile leaves the main pile, all crates above it are already gone. So the main pile is exactly as it was before this crate came, and the second pile is too. The state from before is right, so the state now is right again.
ways:
  - name: Look at the whole pile
    time: O(n²)
    note: No second pile. Good for testing.
  - name: Store the smallest weight next to each crate
    time: O(n)
    note: Each entry holds the smallest weight up to this height. Very short, and there is no comparison when a crate leaves.
  - name: Second pile only for new smallest weights
    time: O(n)
    note: Often needs much less memory, but take care with equal weights.
tips:
  - If changes happen only at one end, any value about the whole pile can be stored at each height. This works for the largest weight, the sum or the greatest common divisor too.
  - Two such piles, back to back, make a queue that knows its smallest value.
  - When you compare with equal values, ask what happens if one of two equal things leaves.
twists:
  - change: Crates come at the top and leave at the bottom.
    then: Use a queue that keeps only the weights which can still become the smallest, from small to large.
  - change: The crane can also take out the lightest crate from anywhere in the pile.
    then: Use a heap and mark the crates that are already gone.
  - change: Someone asks for the second smallest weight.
    then: Store the two smallest weights next to each crate.
practice:
  name: Min Stack
  url: https://leetcode.com/problems/min-stack/
bug:
  hints:
    - In the samples, the smallest weight is never there twice.
    - Put two crates with the weight 4 on the pile and take one away. What does the second pile look like?
  broken: 'if (!lows.length || weight < lows[lows.length - 1]) lows.push(weight)'
  fixed: 'if (!lows.length || weight <= lows[lows.length - 1]) lows.push(weight)'
  why: The broken line stores only one of two equal weights. When one of the crates leaves, the weight is removed from the second pile, although the other crate is still there.
---
In a harbour, a crane works on one pile of crates. It can put a crate on top of the pile, and it can take away the crate at the top. At the beginning, the pile is empty.

From time to time, the foreman asks how much the lightest crate on the pile weighs at that moment. Answer each question.

## Input

The first line has `n`. Each of the next `n` lines tells what happens, in this order:

- `put w` means that a crate with the weight `w` is put on the pile
- `take` means that the crate at the top is taken away
- `ask` is a question by the foreman

The crane never takes a crate from an empty pile. There is at least one question.

## Output

For each question, print the weight of the lightest crate on its own line. If the pile is empty, print `none`.

## Limits

- `1 ≤ n ≤ 200,000`
- `1 ≤ w ≤ 1,000,000,000`
