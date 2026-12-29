function solve(input: string) {
  const [first, name] = input.trim().split("\n")
  const [n, m] = first.split(" ").map(Number)

  let spare = n - m
  const kept: string[] = []
  for (const letter of name) {
    while (spare > 0 && kept.length && kept[kept.length - 1] > letter) {
      kept.pop()
      spare--
    }
    kept.push(letter)
  }

  return kept.slice(0, m).join("")
}
