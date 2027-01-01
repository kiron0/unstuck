function build(n: number, place: (platform: number) => [number, number]) {
  const ladders = Array.from({ length: n + 1 }, () => [0, 0])
  for (let platform = 2; platform <= n; platform++) {
    const [parent, side] = place(platform)
    const free = ladders[parent][side] === 0 ? side : 1 - side
    ladders[parent][free] = platform
  }
  return `${n}\n${ladders.slice(1).map((pair) => pair.join(" ")).join("\n")}`
}

function grow(random: Random, n: number, reach: number) {
  const open = [1]
  const used = new Array<number>(n + 1).fill(0)
  return build(n, (platform) => {
    const i = random(Math.max(0, open.length - reach), open.length - 1)
    const parent = open[i]
    used[parent]++
    if (used[parent] === 2) {
      open[i] = open[open.length - 1]
      open.pop()
    }
    open.push(platform)
    return [parent, random(0, 1)]
  })
}

function small(random: Random) {
  return grow(random, random(1, 12), random(1, 6))
}

function large(random: Random) {
  return grow(random, 200000, 3)
}

function edges(random: Random) {
  const n = 200000
  return [
    "1\n0 0",
    "2\n0 2\n0 0",
    "4\n2 0\n3 0\n4 0\n0 0",
    "3\n2 3\n0 0\n0 0",
    build(n, (platform) => [platform - 1, 0]),
    build(n, (platform) => [platform - 1, 1]),
    build(n, (platform) => [platform - 1, platform % 2]),
    build(n, (platform) => [platform - 1, (platform >> 1) % 2]),
    build(n, (platform) => [platform - 1, platform === 90000 ? 1 : platform % 2]),
    build(n, (platform) => [platform >> 1, platform % 2]),
    grow(random, n, 1),
    grow(random, n, n),
    grow(random, 2500, 2),
  ]
}
