function solve(input: string) {
  const [, ...words] = input.trim().split("\n")
  const groups = new Map<string, { first: string; count: number }>()

  for (const word of words) {
    const name = [...word].sort().join("")
    const group = groups.get(name)
    if (group) group.count++
    else groups.set(name, { first: word, count: 1 })
  }

  let largest = { first: "", count: 0 }
  for (const group of groups.values()) if (group.count > largest.count) largest = group
  return `${groups.size} ${largest.count} ${largest.first}`
}
