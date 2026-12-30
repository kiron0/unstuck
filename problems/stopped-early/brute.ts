function solve(input: string) {
  const [n, k, ...notes] = input.trim().split(/\s+/).map(Number)
  if (n > 6000) throw new Error("Too many notes for this way")
  const hiker = notes.find((note) => notes.filter((other) => other === note).length !== k)!
  return `${hiker} ${notes.filter((other) => other === hiker).length}`
}
