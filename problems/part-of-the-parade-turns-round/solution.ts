function solve(input: string) {
  const [[, a, b, first], follower] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const next = [first, ...follower]
  let before = 0
  for (let place = 1; place < a; place++) before = next[before]
  const last = next[before]
  for (let round = a; round < b; round++) {
    const moved = next[last]
    next[last] = next[moved]
    next[moved] = next[before]
    next[before] = moved
  }
  return `${next[0]}\n${next.slice(1).join(" ")}`
}
