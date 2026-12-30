function solve(input: string) {
  const [n, ...arms] = input.trim().split(/\s+/).map(Number)
  if (n > 1000) throw new Error("Too many signposts for this way")
  return arms
    .map((_, i) => {
      const known = new Set<number>()
      for (let at = i + 1; !known.has(at); at = arms[at - 1]) known.add(at)
      return known.size
    })
    .join(" ")
}
