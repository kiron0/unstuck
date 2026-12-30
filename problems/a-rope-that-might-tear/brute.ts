function solve(input: string) {
  const [n, k] = input.trim().split(/\s+/).map(Number)
  if (n > 300) throw new Error("Too many weights for this way")
  let less = Array.from({ length: n + 1 }, (_, i) => (i ? Infinity : 0))
  let first = 0
  for (let ropes = 1; ropes <= k; ropes++) {
    const now = [0]
    for (let size = 1; size <= n; size++) {
      now[size] = Infinity
      for (let weight = 1; weight <= size; weight++) {
        const worst = 1 + Math.max(less[weight - 1], now[size - weight])
        if (worst >= now[size]) continue
        now[size] = worst
        if (size === n) first = weight
      }
    }
    less = now
  }
  return `${less[n]} ${first}`
}
