function solve(input: string) {
  let ring = [...input.trim()]
  if (ring.length > 3000) throw new Error("Too many children for this way")
  while (new Set(ring).size > 1) {
    const [first, ...rest] = ring
    rest.splice(rest.findIndex((team) => team !== first), 1)
    ring = [...rest, first]
  }
  return `${ring[0] === "R" ? "Red" : "Blue"} ${ring.length}`
}
