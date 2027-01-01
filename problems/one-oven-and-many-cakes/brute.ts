function solve(input: string) {
  const [[n], ...cakes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many cakes for this way")
  const open = new Set(cakes.map((_, i) => i))
  const baked: number[] = []
  let clock = 0
  while (open.size > 0) {
    let best = -1
    for (const i of open) {
      if (cakes[i][0] <= clock && (best < 0 || cakes[i][1] < cakes[best][1])) best = i
    }
    if (best < 0) {
      clock = Math.min(...[...open].map((i) => cakes[i][0]))
      continue
    }
    open.delete(best)
    baked.push(best + 1)
    clock += cakes[best][1]
  }
  return baked.join(" ")
}
