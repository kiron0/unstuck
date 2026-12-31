function solve(input: string) {
  const [strip, place] = input.trim().split("\n")
  const k = Number(place)

  return k <= strip.length ? strip.slice(0, k) : "-"
}
