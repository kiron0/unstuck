function solve(input: string) {
  const [[n], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 200) throw new Error("Too many islands for this way")
  let worth = Array<number>(n + 1).fill(0)
  for (let moves = 0; moves <= 2 * n; moves++) {
    worth = worth.map((_, island) => {
      const next = lines.filter(([from]) => from === island).map(([, to]) => -worth[to])
      return next.length ? Math.max(...next) : -1
    })
  }
  return worth.slice(1).map((value) => (value > 0 ? "W" : value < 0 ? "L" : "D")).join("")
}
