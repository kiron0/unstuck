---
title: Who leaves the dance next
level: medium
topic: number-theory
added: 2027-01-01T11:24:00+06:00
summary: In a huge ring, every second dancer leaves. Who is the k-th one to leave?
time: 2
memory: 256
samples: 2
notes:
  - With 8 dancers, the order is 2, 4, 6, 8, 3, 7, 5, 1. So the third is 6, the fifth is 3, and the last one is 1.
  - In the first round, the dancers 2, 4, 6 and so on leave. The fourth of them is 8.
hints:
  - Who leaves during the first round? Answer all questions about this round with one simple formula.
  - After the first round, about half of the dancers are left, and it goes on in the same way. Can you give them new numbers from 1 on, and ask the same question again?
  - If n is even, the next round begins as usual with the first dancer, who stays. If n is odd, dancer n stays as the last one of the round, so dancer 1 has to leave next. Then count dancer n as the first one of the new ring. At the end, turn the new number back into the old one.
quiz:
  options: [queues, linked-lists, fenwick-trees]
  tell: >-
    The numbers are so large that nobody can play the game. So look for a rule that turns the question into a much smaller one.
thinking:
  limits: >-
    There are up to 1,000,000,000,000,000 dancers and 100,000 questions. No list can hold them. But each round removes about half of the ring, so there are at most 50 rounds.
  slow: >-
    Keep the ring as a list, and remove every second dancer, one after another.
  pattern: >-
    One round removes all dancers at even places. What is left is a ring of the same kind with half the size. So the big question is the same as a smaller question, if you know how the numbers change.
  build: >-
    If 2k is at most n, the answer is 2k. Otherwise, n / 2 dancers, rounded down, have already left. Subtract them from k, and ask the same question for the ring that is left. Let p be the answer there. If n is even, place p is dancer 2p - 1. If n is odd, the new ring begins with dancer n, so place 1 is dancer n, and place p is dancer 2p - 3.
  corners: >-
    With one dancer, the answer is 1. The case with an odd n is the one where most mistakes happen, so check it with 3 and 5 dancers by hand.
complexity:
  time: O(q × log n)
  space: O(log n)
  why: Each step halves the ring, so a question needs at most about 50 steps.
method:
  name: One round, new numbers, the same question again
  spot:
    - A process that runs in rounds
    - Each round leaves a smaller copy of the start
    - The numbers are far too large to play it
  steps:
    - Answer the questions about the first round directly.
    - Subtract what happened in this round.
    - Solve the smaller question.
    - Turn its answer back into the old numbers.
  why: >-
    In the first round, the dancers at the places 2, 4, 6 and so on leave in this order. So the k-th one is 2k, as long as this place exists. After that, only odd places are left. If n is even, the last one who left was dancer n. Then dancer 1 stays, dancer 3 leaves, and so on. This is a new game with the order 1, 3, 5 and so on, where place p is dancer 2p - 1. If n is odd, the last one who left was dancer n - 1. Now dancer n stays and dancer 1 leaves. This is a new game with the order n, 1, 3, 5 and so on. Here, place 1 is dancer n, and every other place p is dancer 2p - 3. So the answer of the smaller game always gives the answer of the larger one.
ways:
  - name: Play it with a list
    time: O(n)
    note: Each dancer either goes to the end of the list or leaves. Good for testing.
  - name: Halve the ring
    time: O(log n)
    note: For each question, without any list.
  - name: Walk back to the first round
    time: O(log n)
    note: Count the places without an end, so that the k-th one who leaves is at 2k. While this place x is larger than n, replace it by 2 × (x - n) - 1. It is the same dancer one round earlier.
  - name: Formula for the last one
    time: O(1)
    note: For the last dancer only, take away the largest power of 2 from n, double the rest, and add 1.
tips:
  - Write down the order for the sizes 1 to 8. Patterns are much easier to see in a small table.
  - Keep the two questions apart. First find the place in the small ring, and then translate it back.
  - Compare your formula with a simple simulation for all sizes up to 50.
twists:
  - change: Every third dancer leaves.
    then: The idea is the same, but a round now removes a third of the ring, and there are three cases for the remainder of n.
  - change: Only the last dancer is asked, and every m-th one leaves.
    then: Go from small rings to large ones. The last place for n is the last place for n - 1, moved by m around the ring.
  - change: You are asked when a certain dancer leaves.
    then: Use the same rounds in the other direction. An even number leaves in this round. An odd one gets its new place, and you go on.
practice:
  name: Josephus Queries
  url: https://cses.fi/problemset/task/2164
bug:
  hints:
    - In the samples, every ring that is halved has an even size.
    - Play the game with 5 dancers on paper. Who leaves third, and what does the code say?
  broken: 'return 2 * place - 1'
  fixed: 'return n % 2 === 0 ? 2 * place - 1 : place === 1 ? n : 2 * place - 3'
  why: In a ring with an odd size, the dancer with the number n stays at the end of the round. So the next round starts there and not at dancer 1.
---
At a big festival, `n` dancers stand in a ring. They have the numbers `1` to `n` in a circle. The music starts, and the host walks around the ring. Dancer `1` may stay, dancer `2` has to leave, dancer `3` may stay, dancer `4` has to leave, and so on. The host always skips one dancer and sends away the next one who is still in the ring.

This goes on until nobody is left. When only one dancer remains, this dancer leaves as the last one.

You get `q` questions. Each one asks who leaves as number `k` in a ring of `n` dancers.

## Input

The first line has `q`. Each of the next `q` lines has two numbers `n` and `k`.

## Output

Print the answer to each question on a line of its own.

## Limits

- `1 ≤ q ≤ 100,000`
- `1 ≤ k ≤ n ≤ 1,000,000,000,000,000`
