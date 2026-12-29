function solve(input: string) {
  const [[n, m, k], ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (m > 7 || k > 3) throw new Error("Too many plans for this way")
  const extra = Array<number>(n + 1).fill(0)
  let best = Infinity
  const load = (i: number, total: number) => {
    if (i === m) {
      const right = extra.every((amount, town) => amount === (town === 1 ? -k : town === n ? k : 0))
      if (right) best = Math.min(best, total)
      return
    }
    const [a, b, r, c] = roads[i]
    for (let crates = 0; crates <= Math.min(r, k); crates++) {
      extra[a] -= crates
      extra[b] += crates
      load(i + 1, total + crates * c)
      extra[a] += crates
      extra[b] -= crates
    }
  }
  load(0, 0)
  return best === Infinity ? -1 : best
}
