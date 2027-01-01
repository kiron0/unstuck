function solve(input: string) {
  const [[, first], colours, behind] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const colour = [0, ...colours]
  const next = [first, ...behind]

  let last = 0
  let ring = first
  while (ring) {
    let end = ring
    while (next[end] && colour[next[end]] === colour[ring]) end = next[end]
    const after = next[end]

    if (end === ring) last = ring
    else next[last] = after
    ring = after
  }

  const left: number[] = []
  for (let at = next[0]; at; at = next[at]) left.push(at)
  return left.join(" ") || "0"
}
