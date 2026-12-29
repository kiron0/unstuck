function solve(input: string) {
  const [n, ...data] = input.trim().split(/\s+/).map(Number)
  if (n > 1000) throw new Error("Too many persons for this way")
  const known = Array.from({ length: n }, () => new Set<number>())
  for (let person = 0; person < n; person++) {
    for (let at = person; ; at = data[n + at - 1] - 1) {
      known[at].add(data[person])
      if (at === 0) break
    }
  }
  return known.map((set) => set.size).join(" ")
}
