function solve(input: string) {
  const [[n], ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const near: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b] of paths) {
    near[a].push(b)
    near[b].push(a)
  }

  const open = near.map((huts) => huts.length)
  let layer = open.flatMap((count, hut) => (hut && count < 2 ? [hut] : []))
  let left = n
  let rounds = 0
  while (left > 2) {
    const inner: number[] = []
    for (const hut of layer) {
      for (const next of near[hut]) {
        if (--open[next] === 1) inner.push(next)
      }
    }
    left -= layer.length
    layer = inner
    rounds++
  }

  layer.sort((one, other) => one - other)
  return `${rounds + layer.length - 1}\n${layer.join(" ")}`
}
