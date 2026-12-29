function build(random: Random, free: number[], q: number, group: () => number, leave: number) {
  const left = [...free]
  const here: number[][] = []
  const events: string[] = []
  let arrived = 0
  const slow = free.length * q > 50000000
  const places = left.map((value, i) => [value, i]).filter(([value]) => value > 0)
  while (events.length < q) {
    if (events.length && here.length && random(1, 100) <= leave) {
      const at = random(0, here.length - 1)
      const [number, field, size] = here[at]
      here[at] = here[here.length - 1]
      here.pop()
      left[field] += size
      events.push(`- ${number}`)
      continue
    }
    const size = group()
    arrived++
    events.push(`+ ${size}`)
    if (slow) continue
    const field = places.length ? left.findIndex((value) => value >= size) : -1
    if (field < 0) continue
    left[field] -= size
    here.push([arrived, field, size])
  }
  return `${free.length} ${q}\n${free.join(" ")}\n${events.join("\n")}`
}

function small(random: Random) {
  const most = [3, 9, 1000000000][random(0, 2)]
  const free = Array.from({ length: random(1, 9) }, () => random(0, most))
  return build(random, free, random(1, 14), () => random(1, most), random(0, 50))
}

function large(random: Random) {
  const free = Array.from({ length: 200000 }, () => random(0, 1000000000))
  return build(random, free, 200000, () => random(1, 1000000000), 0)
}

function edges(random: Random) {
  const M = 1000000000
  const list = (length: number, value: (i: number) => number) => Array.from({ length }, (_, i) => value(i))
  return [
    "1 1\n0\n+ 1",
    "1 3\n5\n+ 5\n- 1\n+ 5",
    "3 2\n1 2 2\n+ 2\n+ 2",
    "5 3\n0 0 0 0 7\n+ 7\n- 1\n+ 7",
    `2 4\n${M} ${M}\n+ ${M}\n+ ${M}\n+ 1\n- 2`,
    build(random, list(200000, () => 1), 200000, () => 1, 0),
    `200000 200000\n${list(200000, (i) => (i === 199999 ? M : 0)).join(" ")}\n${list(100000, (i) => i + 1).map((i) => `+ ${M}\n- ${i}`).join("\n")}`,
    build(random, list(131073, (i) => i), 200000, () => random(1, 131072), 0),
    build(random, list(200, () => random(1, 1000)), 200000, () => random(1, 400), 45),
    build(random, list(1000, () => random(1, 1000)), 3000, () => random(1, 1000), 40),
  ]
}
