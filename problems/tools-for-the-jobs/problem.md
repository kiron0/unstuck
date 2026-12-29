---
title: Tools for the jobs
level: hard
topic: network-flow
added: 2026-12-29T18:17:00+06:00
summary: Each job pays money but needs certain tools, and a tool is bought only once. Which jobs bring the largest profit?
time: 2
memory: 256
samples: 2
notes:
  - The first job pays 10 and needs tools for 3 and 4. The second one pays 5, but its tool alone costs 7. So take only the first job, for a profit of 3.
  - No job pays for its tool, so it is best to do nothing.
hints:
  - If you take a job, you must buy all of its tools. But a tool that you already have is free for the next job. Why does a decision for each job alone not work?
  - Start with all jobs taken and all tools for free. From this dream, you must lose something. For each job, you either lose its pay, or you pay for all of its tools. What is the smallest loss?
  - Draw a network. A pipe from the start to each job has the pay as its limit, and a pipe from each tool to the end has the price. From each job to its tools, there are pipes without a limit. The smallest loss is the cheapest cut, and that is the largest flow.
quiz:
  options: [bitmask-dp, two-pointers, fenwick-trees]
  tell: >-
    It is a choice of yes or no for each thing, and a yes forces a yes somewhere else. Cuts in a network describe exactly that.
thinking:
  limits: >-
    There can be 200 jobs, so you cannot try all sets of jobs. A network with 400 places and 4,000 pipes is small.
  slow: >-
    Try each set of jobs, and add up the prices of the tools that it needs. This works for about 20 jobs.
  pattern: >-
    "If this, then also that" with gains and costs can be written as a cut. A pipe without a limit can never be cut, so it forces both ends to the same side in one direction. What you lose is the price of the cut.
  build: >-
    Add up the pay of all jobs. Build the network with a start, all jobs, all tools and an end. Then find the largest flow from the start to the end. Search for a way with free room again and again, push as much as fits, and open the way back by the same amount. The profit is the pay of all jobs minus the flow.
  corners: >-
    To do nothing is allowed, so the profit is never negative. The method gives 0 on its own then. A job without any needed tool is simply taken. Do not forget the way back in the search, because an early way can use the money of the wrong job.
complexity:
  time: O(f × e)
  space: O(e)
  why: Here e is the number of pipes and f is the number of ways that are pushed. In such networks, f is usually not much more than the number of jobs and tools.
method:
  name: Choose with a cut
  spot:
    - Things bring money or cost money
    - Taking one thing forces you to take others
    - Costs are shared by several gains
  steps:
    - Connect the start to each gain, with the gain as the limit.
    - Connect each cost to the end, with the cost as the limit.
    - Connect each gain to the costs that it needs, without a limit.
    - Subtract the largest flow from the sum of all gains.
  why: >-
    A cut divides all places into the side of the start and the side of the end. Let the jobs on the side of the start be the ones that you take. No pipe without a limit may be cut, so all of their tools must be on this side too. Then the cut goes through the pay of all jobs that you refuse, and through the price of all tools that you buy. That is exactly your loss. So the cheapest cut is the best plan, and it is as large as the largest flow.
ways:
  - name: Try all sets of jobs
    time: O(2ⁿ × m)
    note: For checking, up to about 15 jobs.
  - name: Take jobs one after another, as long as they pay
    time: O(n × m)
    note: Wrong. Two jobs can be bad alone and good together, because they share a tool.
  - name: The cheapest cut by the largest flow
    time: O(f × e)
    note: Simple ways with a search level by level are enough here. For large networks, use Dinic's algorithm.
tips:
  - Always write down what a cut pipe means in words, such as "refuse this job". If a pipe has no such meaning, it should have no limit.
  - After the flow, search once more from the start through all pipes with free room. The jobs that you reach are the ones to take.
  - For a pipe without a limit, a number larger than all pays together is enough.
twists:
  - change: Some jobs can only be done after certain other jobs.
    then: Add a pipe without a limit from the job to the other job.
  - change: A tool can also be rented for one job at a lower price.
    then: Give the pipe from this job to the tool the rent as its limit. To cut it means to rent.
  - change: Which plan with the best profit has the fewest jobs?
    then: Take only the jobs that you can still reach from the start after the flow.
practice:
  name: Petya and Graph
  url: https://codeforces.com/problemset/problem/1082/G
bug:
  hints:
    - In the samples, no early way must be changed later.
    - The first job pays for a tool that the second job needs more. How can this money be moved to another tool?
  broken: 'room[edge ^ 1] = 0'
  fixed: 'room[edge ^ 1] += push'
  why: The broken line closes the way back. Then an early choice can never be corrected, the flow stays too small, and the profit looks too large.
---
You run a small workshop. There are `n` jobs that you can take, and each one pays some money. For each job, you need certain tools.

A shop sells `m` tools, and each one has a price. You own no tools yet. Once you have bought a tool, you can use it for as many jobs as you like.

You can take any jobs, or none. What is the largest profit, which is the pay of all your jobs minus the price of all tools that you buy?

## Input

The first line has `n` and `m`. The second line has the prices of the `m` tools. Each of the next `n` lines describes one job. It has the pay, the number of needed tools, and then the numbers of these tools.

## Output

Print the largest profit.

## Limits

- `1 ≤ n, m ≤ 200`
- each pay and each price is a number from `1` to `1,000,000`
- a job never lists a tool twice, and all jobs together list at most `4,000` tools
