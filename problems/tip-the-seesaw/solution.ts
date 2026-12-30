function solve(input: string) {
  const [m, rock, ...stones] = input.trim().split(/\s+/).map(Number)
  const together = stones.reduce((sum, stone) => sum + stone, 0)
  if (together <= rock) return 0

  const weight = new Float64Array(2 ** m)
  for (let used = 1; used < 2 ** m; used++) {
    const last = 31 - Math.clz32(used)
    weight[used] = weight[used ^ (1 << last)] + stones[last]
  }

  const good = new Uint8Array(2 ** m)
  const wins = (used: number, stone: number) => {
    if (used & (1 << stone)) return false
    return weight[used] + stones[stone] > rock || !good[used | (1 << stone)]
  }
  for (let used = 2 ** m - 1; used > 0; used--) {
    for (let stone = 0; stone < m && !good[used]; stone++) good[used] = Number(wins(used, stone))
  }

  return stones.filter((_, stone) => wins(0, stone)).length
}
