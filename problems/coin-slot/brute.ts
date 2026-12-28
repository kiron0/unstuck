function solve(input: string) {
  const [[, s], coins] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let now = new Set([0])
  const all = new Set<number>()
  for (let used = 0; used < s; used++) {
    now = new Set([...now].flatMap((sum) => coins.map((coin) => sum + coin)))
    for (const sum of now) all.add(sum)
  }
  let price = 1
  while (all.has(price)) price++
  return price
}
