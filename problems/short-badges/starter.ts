function solve(input: string) {
  const [, ...names] = input.trim().split(/\s+/)

  return names.join("\n")
}
