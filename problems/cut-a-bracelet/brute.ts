function solve(input: string) {
  const [ring, order] = input.trim().split(/\s+/)
  const sorted = (beads: string) => [...beads].sort().join("")
  const starts = Array.from({ length: ring.length }, (_, i) => (ring + ring).slice(i, i + order.length))
  return starts.filter((piece) => sorted(piece) === sorted(order)).length
}
