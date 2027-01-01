function solve(input: string) {
  const [, ...names] = input.trim().split("\n")
  if (names.length > 1000) throw new Error("Too many names for this way")
  const shared = (a: string, b: string) => {
    let length = 0
    while (length < a.length && a[length] === b[length]) length++
    return length
  }
  return names.map((name) => names.reduce((sum, other) => sum + shared(name, other), 0)).join("\n")
}
