function solve(input: string) {
  const [n, ...lenses] = input.trim().split(/\s+/).map(Number)
  if (n > 3000) throw new Error("Too many lenses for this way")
  return lenses.map((_, out) => lenses.reduce((total, lens, i) => (i === out ? total : (total * (lens % 1000000)) % 1000000), 1)).join(" ")
}
