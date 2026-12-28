function solve(input: string) {
  const [, ...lines] = input.trim().split("\n")
  let garden = lines.map((line) => [...line])
  let hour = 0
  let last = garden.flat().filter((plot) => plot === "M").length
  while (true) {
    let fresh = 0
    const next = garden.map((row, r) =>
      row.map((plot, c) => {
        const near = [garden[r - 1]?.[c], garden[r + 1]?.[c], row[c - 1], row[c + 1]]
        if (plot !== "." || !near.includes("M")) return plot
        fresh++
        return "M"
      }),
    )
    if (!fresh) break
    hour++
    last = fresh
    garden = next
  }
  return garden.flat().includes(".") ? -1 : `${hour} ${last}`
}
