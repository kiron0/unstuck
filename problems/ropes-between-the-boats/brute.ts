function solve(input: string) {
  const [first, ...lines] = input.trim().split("\n")
  const [n, q] = first.split(" ").map(Number)
  if (n * q > 1000000) throw new Error("Too many changes for this way")
  const ropes = new Set<string>()
  return lines
    .map((line) => {
      const [sign, one, other] = line.split(" ")
      const rope = [Number(one), Number(other)].sort((a, b) => a - b).join(" ")
      if (sign === "+") ropes.add(rope)
      else ropes.delete(rope)
      const near: number[][] = Array.from({ length: n + 1 }, () => [])
      for (const tied of ropes) {
        const [a, b] = tied.split(" ").map(Number)
        near[a].push(b)
        near[b].push(a)
      }
      const seen = new Set<number>()
      let groups = 0
      for (let boat = 1; boat <= n; boat++) {
        if (seen.has(boat)) continue
        groups++
        const open = [boat]
        seen.add(boat)
        for (const place of open) {
          for (const next of near[place]) {
            if (seen.has(next)) continue
            seen.add(next)
            open.push(next)
          }
        }
      }
      return groups
    })
    .join("\n")
}
