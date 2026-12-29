function solve(input: string) {
  const [size, numbers, directions] = input.trim().split("\n")
  if (Number(size) > 2500) throw new Error("Too many boats for this way")
  let boats = numbers.split(" ").map((energy, i) => ({ name: i + 1, energy: Number(energy), right: directions[i] === ">" }))
  while (true) {
    const at = boats.findLastIndex((boat, i) => boat.right && i + 1 < boats.length && !boats[i + 1].right)
    if (at < 0) break
    const [one, other] = [boats[at], boats[at + 1]]
    const winner = one.energy > other.energy ? one : other
    const rest = Math.abs(one.energy - other.energy)
    boats.splice(at, 2, ...(rest ? [{ ...winner, energy: rest }] : []))
  }
  return boats.map(({ name, energy }) => `${name} ${energy}`).join("\n") || 0
}
