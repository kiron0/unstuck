function solve(input: string) {
  const [n, ...line] = input.trim().split(/\s+/).map(Number)
  if (n > 150) throw new Error("Too many dancers for this way")
  let [best, moves] = [Infinity, 0]
  for (let move = 0; move < n; move++) {
    const now = [...line.slice(move), ...line.slice(0, move)]
    let swaps = 0
    for (let sorted = false; !sorted; ) {
      sorted = true
      for (let i = 1; i < n; i++) {
        if (now[i - 1] < now[i]) continue
        ;[now[i - 1], now[i]] = [now[i], now[i - 1]]
        swaps++
        sorted = false
      }
    }
    if (swaps < best) [best, moves] = [swaps, move]
  }
  return `${best} ${moves}`
}
