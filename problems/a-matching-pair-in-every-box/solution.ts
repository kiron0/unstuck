function solve(input: string) {
  const [[n], gloves] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const leader = Array.from({ length: n + 1 }, (_, i) => i)

  function find(kind: number) {
    while (leader[kind] !== kind) {
      leader[kind] = leader[leader[kind]]
      kind = leader[kind]
    }
    return kind
  }

  let swaps = 0
  for (let box = 0; box < n; box++) {
    const a = find(gloves[2 * box])
    const b = find(gloves[2 * box + 1])
    if (a === b) continue
    leader[a] = b
    swaps++
  }
  return swaps
}
