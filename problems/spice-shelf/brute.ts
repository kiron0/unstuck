function solve(input: string) {
  const jars = input.trim().split("\n")[1].split(" ").map(Number)
  const seen = new Set<number>()
  for (let from = 0; from < jars.length; from++) {
    let mix = 0
    for (let to = from; to < jars.length; to++) {
      mix |= jars[to]
      seen.add(mix)
    }
  }
  return seen.size
}
