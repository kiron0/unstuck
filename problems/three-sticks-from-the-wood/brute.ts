function solve(input: string) {
  const [n, ...sticks] = input.trim().split(/\s+/).map(Number)
  if (n > 500) throw new Error("Too many sticks for this way")
  let ways = 0
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      for (let k = 0; k < j; k++) {
        const [a, b, c] = [sticks[i], sticks[j], sticks[k]]
        if (a < b + c && b < a + c && c < a + b) ways++
      }
    }
  }
  return ways
}
