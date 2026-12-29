function solve(input: string) {
  const [n, m, ...lines] = input.trim().split(/\s+/).map(Number)

  const coming = Array.from({ length: n + 1 }, () => [] as number[])
  const open = Array<number>(n + 1).fill(0)
  for (let i = 0; i < 2 * m; i += 2) {
    coming[lines[i + 1]].push(lines[i])
    open[lines[i]]++
  }

  const result = Array<string>(n + 1).fill("D")
  const queue: number[] = []
  const decide = (island: number, letter: string) => {
    result[island] = letter
    queue.push(island)
  }

  for (let island = 1; island <= n; island++) if (open[island] === 0) decide(island, "L")
  for (const island of queue) {
    for (const from of coming[island]) {
      if (result[from] !== "D") continue
      if (result[island] === "L") decide(from, "W")
      else if (--open[from] === 0) decide(from, "L")
    }
  }

  return result.slice(1).join("")
}
