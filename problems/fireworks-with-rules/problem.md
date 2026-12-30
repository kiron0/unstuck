---
title: Fireworks with rules
level: hard
topic: shortest-paths
added: 2026-12-30T15:30:00+06:00
summary: Some rockets must wait for others, and some must not wait too long. When does each rocket start at the earliest?
time: 1
memory: 256
samples: 2
notes:
  - Rocket 2 waits 3 seconds after rocket 1, and rocket 3 waits 4 more. Then rocket 3 is 7 seconds after rocket 1, and up to 10 are allowed.
  - Rocket 2 must be at least 5 seconds after rocket 1, but rocket 1 must also be at least 1 second after rocket 2.
hints:
  - A rule with min says that one time is at least another time plus something. Can you write a rule with max in the same form?
  - If b is at most d seconds after a, then a is at least b minus d. So all rules say "at least". Let all rockets start at 0 and look for a rule that is broken. What is the smallest change that repairs it?
  - Each rule is an arrow with a length, and the earliest time of a rocket is the length of the longest way to it. If the times still change after n rounds, some rules push each other up for ever.
quiz:
  options: [greedy, fenwick-trees, binary-search]
  tell: >-
    Each rule compares the times of two rockets with a fixed gap. Such rules are arrows with lengths, and the earliest times are lengths of ways.
thinking:
  limits: >-
    There are at most 500 rockets and 5,000 rules. Going through all rules once for each rocket makes 2,500,000 steps, which is nothing.
  slow: >-
    Try all start times. Even with 10 rockets and 100 seconds, there are far too many plans.
  pattern: >-
    All rules can be turned into the same form, "this time is at least that time plus a gap". That is exactly what holds for the longest ways in a graph with arrows.
  build: >-
    Write each min rule as an arrow from a to b with length d. Write each max rule as an arrow from b to a with length -d. Set all times to 0. Then go through all arrows again and again. If the time at the end of an arrow is too small, raise it to the time at its beginning plus the length. If a whole round changes nothing, the times are the answer. If there is still a change in round n, no plan exists.
  corners: >-
    With a max rule, b may also start before a. The times may not be below 0, and starting all of them at 0 takes care of that. Rules can contradict each other in long circles, not only in pairs. Two rockets can have several rules.
complexity:
  time: O(n × m)
  space: O(n + m)
  why: Each round goes through all m rules, and after at most n rounds, the times are fixed or no plan exists.
method:
  name: Rules as arrows (difference constraints)
  spot:
    - Rules compare two unknown values
    - Each rule has a fixed gap
    - The earliest or the latest plan is wanted
  steps:
    - Bring all rules into the form "at least".
    - Draw an arrow with the gap as its length.
    - Start with the smallest values and repair broken rules.
    - Stop when a round changes nothing, or say that it is impossible after n rounds.
  why: >-
    A time is only raised when a rule forces it, so no time is ever above its value in any plan that works. So if the process stops, all rules hold, and each time is as small as possible. A forced value comes from a way of arrows, and without an endless push, the longest way never visits a rocket twice. Such a way has fewer than n arrows, and each round makes at least one more arrow of it right. So after n - 1 rounds, nothing can change any more. If something still changes, there is a circle of rules that raises its own times, and then no plan can exist.
ways:
  - name: Try all times
    time: exponential
    note: Good for testing with up to 4 rockets and small gaps.
  - name: Repair broken rules in rounds
    time: O(n × m)
    note: Bellman-Ford. Short and safe, and it also finds contradictions.
  - name: Repair only what has changed
    time: O(n × m)
    note: Keep a queue of rockets with a new time. This is often much faster, but not in the worst case.
tips:
  - Write each rule as a sentence with "at least" before you write code. Most mistakes come from an arrow in the wrong direction.
  - If you want the latest times instead of the earliest ones, use "at most" everywhere and look for shortest ways.
  - Stop as soon as a round changes nothing. For most inputs, that is long before round n.
twists:
  - change: Each rule must hold exactly, such as "b is exactly 5 seconds after a".
    then: Use two rules for it, one with min and one with max. If all rules are of this kind, a walk through the graph is enough.
  - change: You want the shortest show, so the last start should be as early as possible.
    then: The earliest times already give it.
  - change: The gaps are unknown but must all be the same, and you want the largest one that works.
    then: Search for the gap by halving, and check each guess with the same method.
practice:
  name: King (UVa 515)
  url: https://onlinejudge.org/external/5/515.pdf
bug:
  hints:
    - In the first sample, the rule with max holds by itself.
    - If b must be at most 3 seconds after a, and b is late because of another rule, which of the two has to move?
  broken: 'return kind === "min" ? [a, b, d] : [a, b, -d]'
  fixed: 'return kind === "min" ? [a, b, d] : [b, a, -d]'
  why: The broken line draws the arrow of a max rule from a to b. That says that b is not much earlier than a, which is a different rule. If b is at most d seconds after a, then a is at least b minus d, so the arrow goes from b to a.
---
A town prepares its fireworks with `n` rockets. The crew has written down `m` rules about the seconds at which the rockets start. There are two kinds of rules:

- `min a b d` means that rocket `b` starts at least `d` seconds after rocket `a`
- `max a b d` means that rocket `b` starts at most `d` seconds after rocket `a`, and it may also start before it

The show begins at second 0, and no rocket starts earlier. All rockets should start as early as the rules allow. It turns out that if a plan exists at all, there is one plan in which every single rocket has its earliest possible time.

Find this plan.

## Input

The first line has `n` and `m`. Each of the next `m` lines has one rule in the form above.

## Output

Print the start times of rockets 1 to `n` in the plan, on one line. If no plan fits all rules, print `impossible`.

## Limits

- `2 ≤ n ≤ 500`
- `1 ≤ m ≤ 5,000`
- `0 ≤ d ≤ 1,000,000`
- in each rule, `a` and `b` are different rockets from `1` to `n`
