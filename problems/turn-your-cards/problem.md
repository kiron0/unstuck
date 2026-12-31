---
title: Turn your cards
level: hard
topic: segment-trees
added: 2026-12-31T13:23:00+06:00
summary: Fans hold cards with a red and a white side and turn them block by block. Find the longest red stretch.
time: 3
memory: 256
samples: 2
notes:
  - At first, the longest red stretch has the fans 4 and 5. After the turn, the first five fans show red. Among the fans 4 to 6, only the first two show red.
  - At first, nobody shows red. Then the fan in the middle turns the card.
hints:
  - Suppose you know the longest red stretch of a left half and of a right half. Which stretch could be longer than both?
  - One that goes over the border. So each block also needs the length of the red stretch at its beginning and at its end. But what happens to these numbers when all fans in the block turn their cards?
  - Red becomes white and white becomes red. So keep the same three numbers for white too. Then a turn only swaps them, and you can note it for the whole block.
quiz:
  options: [stacks, two-pointers, fenwick-trees]
  tell: >-
    There are changes on whole stretches and questions about any stretch, all mixed. And the answer for two parts next to each other can be put together from a few numbers of each part.
thinking:
  limits: >-
    There are up to 100,000 fans and 100,000 steps. Looking at each fan in each step takes up to 10,000,000,000 steps. So each step may only touch a small number of blocks.
  slow: >-
    Turn each card in the stretch one by one. For a question, walk over the stretch and count how many red cards in a row you see. This works for a few thousand fans.
  pattern: >-
    A longest stretch is either inside the left part, inside the right part, or it crosses the border. For the last case, the end of the left part and the beginning of the right part are enough. A turn changes the role of the two colours, so if a block knows everything about both colours, a turn is just a swap.
  build: >-
    Build a tree of blocks. For each colour, a block stores the stretch at its beginning, the stretch at its end, and its longest one. To turn a stretch, swap the numbers of the two colours in each block that is fully inside, and leave a note for the two halves. For a question, visit the blocks from left to right. Keep the best stretch so far, and the red stretch that is still open at the end.
  corners: >-
    If a whole block is red, its first stretch reaches into the right half, and an open stretch goes on through the block. Two turns on the same block cancel each other, so the note must switch on and off. If no card is red, the answer is 0. Hand the note down before you look at the halves.
complexity:
  time: O((n + q) log n)
  space: O(n)
  why: Each step visits at most about four blocks on each level of the tree, and joining two blocks takes a fixed number of steps.
method:
  name: Store both colours, turn by swapping
  spot:
    - Changes that switch each item between two states
    - Questions about the longest run in a stretch
    - The two are mixed, so nothing can be prepared
  steps:
    - Store first, last and longest run for each state.
    - Join two halves over their border.
    - Switch a block by swapping the two states.
    - Leave a note, and hand it down when needed.
  why: >-
    The longest run of a joined block lies on one side, or it contains the border. In the second case, it is the last run of the left half together with the first run of the right half. The first run of the joined block is the first run of the left half, unless the left half has only one colour, and then the first run of the right half is added. So the numbers of both halves are enough. A turn changes each card, so a red run becomes a white run at the same place. That is why swapping the numbers gives exactly the block after the turn. A second turn swaps them back, so a note with two values is enough.
ways:
  - name: Card by card
    time: O(n × q)
    note: Follows the story. Good for testing.
  - name: One huge number in binary
    time: O(n × q × log n / 64)
    note: Python can turn a stretch with a single XOR. To find the longest run, join the number with moved copies of itself. This is slow on paper, but very fast in practice.
  - name: Tree of blocks with swaps
    time: O((n + q) log n)
    note: Six numbers and one note for each block.
tips:
  - If a change switches between two states, store the answer for both states. Then the change is a swap and costs almost nothing.
  - For a question, you do not have to join blocks into new ones. Go from left to right and keep only the best run and the open run.
  - Try a question that starts in the middle of a long red stretch and covers several full blocks. This is where most mistakes hide.
twists:
  - change: Questions ask for the longest stretch of one colour, red or white.
    then: Keep two open runs, one for each colour, and take the better result.
  - change: A step can also make a whole stretch red.
    then: Add a second kind of note that sets all cards. It cancels any older note on the same block.
  - change: Questions ask for the number of red cards.
    then: One number for each block is enough. After a turn, it is the size of the block minus the old number.
practice:
  name: Vacation Query
  url: https://atcoder.jp/contests/abc322/tasks/abc322_f
bug:
  hints:
    - In the samples, no red stretch goes through a whole block that lies in the middle of a question.
    - Five fans in a row show red, and the question starts at the second one. Several blocks are joined for the answer. What happens to the open stretch in a block that is all red?
  broken: 'open = last[1][block]'
  fixed: 'open = last[1][block] === high - low + 1 ? open + last[1][block] : last[1][block]'
  why: If a block is all red, the stretch that was open before it goes on through the whole block. The broken line forgets the part before the block.
---
At a big match, `n` fans sit in a row. Each of them holds a card with a red side and a white side.

There are `q` steps, one after another. In each step, a drummer tells all fans from seat `a` to seat `b` to turn their cards, or a camera shows the fans from seat `a` to seat `b`. For the camera, only one thing counts. How long is the longest stretch of neighbours in the picture who all show red?

## Input

The first line has `n` and `q`. The second line has `n` letters, one for each fan from the first to the last seat. An `R` stands for red and a `W` for white. Each of the next `q` lines has three numbers `t`, `a` and `b`. If `t` is `1`, the fans turn their cards. If `t` is `2`, the camera shows them.

## Output

For each time that the camera shows the fans, print the length of the longest red stretch in the picture on its own line. If nobody in the picture shows red, print `0`. The camera is used at least once.

## Limits

- `1 ≤ n, q ≤ 100,000`
- `1 ≤ a ≤ b ≤ n`
