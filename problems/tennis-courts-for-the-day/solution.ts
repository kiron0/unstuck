function solve(input: string) {
  const [[, k], ...groups] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  groups.sort((one, other) => one[1] - other[1])
  const free = new Array(k).fill(0)
  let happy = 0

  for (const [start, end] of groups) {
    let court = -1
    for (let i = 0; i < k; i++) {
      if (free[i] <= start && (court < 0 || free[i] > free[court])) court = i
    }
    if (court < 0) continue
    free[court] = end
    happy++
  }

  return happy
}
