function solve(input: string) {
  const [[n], ...nails] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 90) throw new Error("Too many nails for this way")
  const places = new Set(nails.map((nail) => nail.join(" ")))
  let count = 0
  let smallest = Infinity
  for (const [x, y] of nails) {
    nails.forEach(([a, b], i) => {
      nails.slice(i + 1).forEach(([c, d]) => {
        const area = Math.abs((a - x) * (d - y) - (b - y) * (c - x))
        if (!area || (a - x) * (c - x) + (b - y) * (d - y)) return
        if (!places.has(`${a + c - x} ${b + d - y}`)) return
        count++
        smallest = Math.min(smallest, area)
      })
    })
  }
  return count ? `${count / 4} ${smallest}` : "0 0"
}
