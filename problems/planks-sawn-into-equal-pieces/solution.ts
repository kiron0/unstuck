function solve(input: string) {
  const planks = input.trim().split("\n")[1].split(" ").map(Number)
  const longest = planks.reduce((a, b) => Math.max(a, b))
  const exists = new Uint8Array(longest + 1)
  for (const plank of planks) exists[plank] = 1

  function commonDivisor(a: number, b: number) {
    while (b > 0) {
      const rest = a % b
      a = b
      b = rest
    }
    return a
  }

  let lengths = 0
  for (let piece = 1; piece <= longest; piece++) {
    let common = 0
    for (let plank = piece; plank <= longest && common !== piece; plank += piece) {
      if (exists[plank]) common = commonDivisor(plank, common)
    }
    if (common === piece) lengths++
  }
  return lengths
}
