function build(plan: number[]) {
  return `${plan.length}\n${plan.join(" ")}`
}

function possible(random: Random, n: number, wait: number) {
  const plan: number[] = []
  const canal: number[] = []
  let arrived = 0
  while (plan.length < n) {
    if (arrived < n && (!canal.length || random(0, wait))) canal.push(++arrived)
    else plan.push(canal.pop()!)
  }
  return plan
}

function swapped(random: Random, plan: number[], from: number) {
  const a = random(from, plan.length - 1)
  const b = random(from, plan.length - 1)
  const boat = plan[a]
  plan[a] = plan[b]
  plan[b] = boat
  return plan
}

function small(random: Random) {
  const plan = possible(random, random(1, 9), random(1, 3))
  return build(random(0, 1) ? plan : swapped(random, plan, 0))
}

function large(random: Random) {
  return build(possible(random, 200000, 1))
}

function edges(random: Random) {
  const n = 200000
  return [
    build([1]),
    build(Array.from({ length: n }, (_, i) => i + 1)),
    build(Array.from({ length: n }, (_, i) => n - i)),
    build([n, ...Array.from({ length: n - 1 }, (_, i) => i + 1)]),
    build(swapped(random, possible(random, n, 1), n - 1000)),
    build(possible(random, n, 20)),
    build(swapped(random, possible(random, 12, 2), 0)),
  ]
}
