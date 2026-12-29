function solve(input: string) {
  const [first, ...rows] = input.trim().split("\n")
  const k = Number(first.split(" ")[1])
  const recipes = rows.map((row) => parseInt(row, 2))
  const all = 2 ** k - 1

  const inside = new Int32Array(all + 1)
  for (const recipe of recipes) inside[recipe]++
  const idle = inside[0]

  for (let bit = 1; bit <= all; bit *= 2) {
    for (let set = 0; set <= all; set++) {
      if (set & bit) inside[set] += inside[set ^ bit]
    }
  }

  let pairs = 0
  for (const recipe of recipes) pairs += inside[all ^ recipe]

  return (pairs - idle) / 2
}
