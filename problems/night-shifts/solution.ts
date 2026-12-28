function solve(input: string) {
  const [n, ...tips] = input.trim().split(/\s+/).map(Number)

  let rest = 0
  let one = 0
  let two = 0
  for (const tip of tips) {
    ;[rest, one, two] = [
      Math.max(rest, one, two),
      rest + tip,
      one + tip,
    ]
  }

  return Math.max(rest, one, two)
}
