function solve(input: string) {
  const [[n, m], room, ...wishes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const best = (helper: number, free: number[]): number => {
    if (helper > n) return 0
    let most = best(helper + 1, free)
    for (let shift = 0; shift < m; shift++) {
      const likes = wishes.some(([a, b]) => a === helper && b === shift + 1)
      if (likes && free[shift]) most = Math.max(most, 1 + best(helper + 1, free.with(shift, free[shift] - 1)))
    }
    return most
  }
  return best(1, room)
}
