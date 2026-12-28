function solve(input: string) {
  const [, ...pile] = input.trim().split(/\s+/).map(Number)
  const stamps = new Set(pile)

  let longest = 0
  for (const first of stamps) {
    if (stamps.has(first - 1)) continue
    let gap = first + 1
    while (stamps.has(gap)) gap++
    let end = gap + 1
    while (stamps.has(end)) end++
    longest = Math.max(longest, end - first)
  }

  return longest
}
