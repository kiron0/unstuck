function solve(input: string) {
  const [n, k, ...springs] = input.trim().split(/\s+/).map(Number)
  if (n > 2500) throw new Error("Too many springs for this way")
  const baths: number[] = []
  springs.forEach((degrees, i) => {
    baths[i] = 1
    for (let before = 0; before < i; before++) {
      const more = degrees - springs[before]
      if (more > 0 && more <= k) baths[i] = Math.max(baths[i], baths[before] + 1)
    }
  })
  return Math.max(...baths)
}
