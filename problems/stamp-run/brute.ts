function solve(input: string) {
  const [, ...pile] = input.trim().split(/\s+/).map(Number)
  let longest = 0
  for (const stamp of pile) {
    for (const bought of [stamp - 1, stamp + 1]) {
      const all = [...pile, bought]
      for (const first of all) {
        let end = first
        while (all.includes(end)) end++
        longest = Math.max(longest, end - first)
      }
    }
  }
  return longest
}
