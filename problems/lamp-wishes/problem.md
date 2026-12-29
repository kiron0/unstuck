---
title: Lamp wishes
level: hard
topic: graphs
added: 2026-12-29T04:15:00+06:00
summary: Every visitor has two wishes about the lamps, and one of them must come true. Find a setting that makes all happy.
time: 2
memory: 256
samples: 2
notes:
  - With lamp 1 off, the first visitor needs lamp 2 on. Then the third visitor needs lamp 3 off, and the second visitor is happy because lamp 1 is off.
  - Each setting of the two lamps makes one of the four visitors unhappy.
hints:
  - Suppose lamp 1 is off. Which visitors have now lost one of their wishes, and what do they force you to do?
  - Every wish that fails turns the other wish of this visitor into a must. Follow these musts from lamp to lamp. Either they end, or you need the same lamp on and off.
  - If the musts end without a clash, keep them all and never touch them again. If they clash, take everything back and try the other setting. If both clash, there is no solution.
quiz:
  options: [greedy, matching, bitmask-dp]
  tell: >-
    Each rule says that one of two things must be true. So if one is false, the other one follows. These steps are arrows from one setting to the next, and arrows make a graph.
thinking:
  limits: >-
    1,000 lamps have 2^1000 settings. But there are only 10,000 visitors, so to follow all consequences of one choice takes at most 20,000 steps. You can do that twice for each lamp.
  slow: >-
    Try both settings for each lamp, one inside the other, and go back when a visitor is unhappy. Without a limit on going back, this can try almost everything.
  pattern: >-
    A rule with two wishes gives two arrows. If the first wish fails, the second must hold, and the other way round. When a choice has been followed to the end without a clash, every visitor who is touched by it is already happy. All others know nothing about these lamps. So the choice can never hurt later, and there is no reason to come back.
  build: >-
    Give each setting a number, for example `2i` for lamp `i` off and `2i + 1` for on. For each visitor, store the two arrows. Then go through the lamps in order. If a lamp is still open, set it to off and follow the arrows with a list. On a clash, undo everything from this try and set the lamp to on.
  corners: >-
    To undo, you need a list of all lamps that were set in this try. Both wishes of a visitor can be about the same lamp. If they are equal, this lamp is fixed. If they are opposite, the visitor is always happy. The first setting in the order of the task is found because off is tried first for each lamp.
complexity:
  time: O(n × m)
  space: O(n + m)
  why: Each lamp is tried at most twice, and one try looks at each arrow at most once.
method:
  name: Follow what must be
  spot:
    - Every variable has two values, like on and off
    - Every rule is about two variables, and one of two things must hold
    - You need any solution, or the first one in some order
  steps:
    - Turn each rule into two arrows, from a failed wish to the other wish.
    - Take a variable that is still open, choose a value, and follow the arrows.
    - Without a clash, keep everything.
    - With a clash, undo and try the other value. If this fails too, there is no solution.
  why: >-
    After a try without a clash, each rule with a failed wish has its other wish fulfilled, or an arrow would have continued. So all rules about the set variables are satisfied, except those that never saw a failed wish, and these are fine as well. What is left are rules between open variables, exactly as before. So a solution of the whole exists if and only if one exists for the rest.
ways:
  - name: All settings
    time: O(2^n × m)
    note: Up to about 20 lamps. Good as a test.
  - name: Follow the arrows, with at most one step back
    time: O(n × m)
    note: Short, and gives the first solution in order.
  - name: Strongly connected components
    time: O(n + m)
    note: No solution if a lamp's two settings lie in one component. The order of the components gives a solution, but not the first one.
tips:
  - Write down each rule as "if not this, then that". The arrows follow at once.
  - A rule that something must be true is the same wish twice.
  - If rules have three wishes, this method no longer works, and no fast one is known.
twists:
  - change: Only the question whether a solution exists, for a million lamps
    then: Find the strongly connected components. That takes one pass over all arrows.
  - change: Two lamps must always be equal
    then: Add two rules. If the first is on, so is the second, and if it is off, so is the second.
  - change: At most one lamp of a group may be on
    then: For small groups, add a rule for each pair. For large ones, add helper lamps that say whether one was on before.
practice:
  name: Giant Pizza
  url: https://cses.fi/problemset/task/1684
bug:
  hints:
    - In the first sample, no try ever fails. In the second, nothing is possible anyway.
    - What is left in the list of lamps after a try with a clash?
  broken: 'if (state[next >> 1] === 1 - (next & 1)) return false'
  fixed: 'if (state[next >> 1] === 1 - (next & 1)) return undo(changed)'
  why: The broken line gives up the try, but leaves all its lamps set. These settings were only true for the wrong choice, and the later steps believe them.
---
A gallery has `n` lamps, and each one is either on or off. `m` visitors come together, and each of them has two wishes. A wish is about one lamp, for example "lamp 4 is on" or "lamp 7 is off". A visitor is happy if at least one of the two wishes comes true.

Find a setting of the lamps that makes all visitors happy. If there are several, take the first one in this order: lamp `1` is off if possible, then lamp `2` is off if possible, and so on.

## Input

The first line has `n` and `m`. Each of the next `m` lines has the two wishes of one visitor. The number `4` means that lamp `4` is on, and `-4` means that it is off.

## Output

Print one line with `n` digits, one for each lamp in order: `1` for on and `0` for off. If no setting makes everybody happy, print `-1`.

## Limits

- `1 ≤ n ≤ 1,000`
- `1 ≤ m ≤ 10,000`
- Both wishes of a visitor can be about the same lamp
