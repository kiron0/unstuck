function solve(input: string) {
  const [first, ...lines] = input.trim().split("\n")
  const [n, q] = first.split(" ").map(Number)
  const changes = lines.map((line) => {
    const [sign, a, b] = line.split(" ")
    return { tied: sign === "+", a: Number(a), b: Number(b) }
  })

  return changes.map(() => n).join("\n")
}
