function solve(input: string) {
  const [word, place] = input.trim().split("\n")
  const k = BigInt(place)

  return `1\n${word}`
}
