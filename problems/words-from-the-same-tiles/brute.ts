function solve(input: string) {
  const [count, ...words] = input.trim().split("\n")
  if (Number(count) > 1000) throw new Error("Too many words for this way")
  const same = (one: string, other: string) => {
    if (one.length !== other.length) return false
    let rest = other
    for (const letter of one) {
      if (!rest.includes(letter)) return false
      rest = rest.replace(letter, "")
    }
    return true
  }
  const groups: string[][] = []
  for (const word of words) {
    const group = groups.find(([first]) => same(first, word))
    if (group) group.push(word)
    else groups.push([word])
  }
  const largest = Math.max(...groups.map((group) => group.length))
  return `${groups.length} ${largest} ${groups.find((group) => group.length === largest)![0]}`
}
