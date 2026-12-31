function solve(input: string) {
  const [[n], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const links: number[][] = Array.from({ length: 2 * n }, () => [])
  for (const [a, b, kind] of lines) links[2 * (a - 1) + kind].push(b - 1)

  const rides = new Int32Array(2 * n).fill(-1)
  rides[0] = 0
  rides[1] = 0
  const queue = [0, 1]
  for (const place of queue) {
    const kind = 1 - (place % 2)
    for (const next of links[place - (place % 2) + kind]) {
      if (rides[2 * next + kind] >= 0) continue
      rides[2 * next + kind] = rides[place] + 1
      queue.push(2 * next + kind)
    }
  }

  const fewest = Array.from({ length: n }, (_, stop) => {
    const reached = [rides[2 * stop], rides[2 * stop + 1]].filter((count) => count >= 0)
    return reached.length ? Math.min(...reached) : -1
  })
  return fewest.join(" ")
}
