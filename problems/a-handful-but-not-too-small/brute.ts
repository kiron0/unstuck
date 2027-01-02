function solve(input: string) {
  const [[, l, r], bowls] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const top = Math.max(...bowls)
  if (top > 300) throw new Error("Too many nuts for this way")
  const values: number[] = []
  for (let nuts = 0; nuts <= top; nuts++) {
    const reached = new Set<number>()
    for (let taken = l; taken <= Math.min(r, nuts); taken++) reached.add(values[nuts - taken])
    let value = 0
    while (reached.has(value)) value++
    values.push(value)
  }
  const total = bowls.reduce((sum, nuts) => sum ^ values[nuts], 0)
  return bowls.filter((nuts) => {
    for (let taken = l; taken <= Math.min(r, nuts); taken++) {
      if ((total ^ values[nuts] ^ values[nuts - taken]) === 0) return true
    }
    return false
  }).length
}
