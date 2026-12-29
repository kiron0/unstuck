function build(n: number, top: (bird: number) => number) {
  return `${n}\n${Array.from({ length: n - 1 }, (_, i) => top(i + 2)).join(" ")}`
}

function twins(random: Random, n: number, back: number) {
  const half = Math.floor((n - 1) / 2)
  const above = Array.from({ length: half }, (_, i) => (i ? random(Math.max(1, i + 1 - back), i) : 0))
  const first = above.map((top, i) => (i ? top + 1 : 1))
  const names = [2 + half]
  const left = above.map((_, i) => i + 1).slice(1)
  const second = [1]
  const ready = new Map([[1, 2 + half]])
  while (left.length) {
    const open = left.filter((bird) => ready.has(above[bird - 1])).slice(0, 40)
    const bird = open[random(0, open.length - 1)]
    left.splice(left.indexOf(bird), 1)
    const name = names[0] + second.length
    ready.set(bird, name)
    second.push(ready.get(above[bird - 1])!)
  }
  return `${2 * half + 1}\n${[...first, ...second].join(" ")}`
}

function small(random: Random) {
  if (random(1, 2) === 1) return twins(random, random(5, 17), random(1, 6))
  const n = random(2, 14)
  const back = random(1, n)
  return build(n, (bird) => random(Math.max(1, bird - back), bird - 1))
}

function large(random: Random) {
  return build(200000, (bird) => random(1, bird - 1))
}

function edges(random: Random) {
  const n = 200000
  return [
    "2\n1",
    "3\n1 1",
    "3\n1 2",
    build(n, (bird) => bird - 1),
    build(n, () => 1),
    build(n, (bird) => bird >> 1),
    build(n, (bird) => (bird <= n / 2 ? bird - 1 : bird - n / 2)),
    build(n, (bird) => Math.max(1, bird - random(1, 3))),
    build(n, (bird) => (bird <= 632 ? 1 : 1 + random(1, 631))),
    twins(random, 1499, 3),
    twins(random, 1499, 700),
    build(1500, (bird) => bird - 1),
    build(1500, (bird) => random(Math.max(1, bird - 20), bird - 1)),
  ]
}
