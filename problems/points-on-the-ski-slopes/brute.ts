function solve(input: string) {
  const [[n, k], points, above = []] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many huts for this way")
  let ways = 0
  for (let end = 1; end <= n; end++) {
    let sum = 0
    for (let hut = end; hut; hut = hut === 1 ? 0 : above[hut - 2]) {
      sum += points[hut - 1]
      if (sum === k) ways++
    }
  }
  return ways
}
