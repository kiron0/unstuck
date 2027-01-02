function solve(input: string) {
  const [, ...tents] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  function square(pegs: number[]) {
    const list: number[] = []
    for (let a = 0; a < 8; a += 2) {
      for (let b = 0; b < a; b += 2) {
        list.push((pegs[a] - pegs[b]) ** 2 + (pegs[a + 1] - pegs[b + 1]) ** 2)
      }
    }
    list.sort((a, b) => a - b)
    const side = list[0]
    return side > 0 && side === list[3] && list[4] === 2 * side && list[5] === 2 * side
  }

  return tents.map((pegs) => (square(pegs) ? "yes" : "no")).join("\n")
}
