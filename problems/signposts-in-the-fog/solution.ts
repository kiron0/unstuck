function solve(input: string) {
  const [n, ...arms] = input.trim().split(/\s+/).map(Number)
  const position = new Array(n).fill(-1)
  const seen = new Array(n).fill(0)

  for (let start = 0; start < n; start++) {
    const walk = []
    let at = start
    while (position[at] < 0) {
      position[at] = walk.length
      walk.push(at)
      at = arms[at] - 1
    }

    if (!seen[at]) {
      const ring = walk.length - position[at]
      for (const place of walk.slice(position[at])) seen[place] = ring
    }
    for (const place of walk.reverse()) seen[place] ||= seen[arms[place] - 1] + 1
  }

  return seen.join(" ")
}
