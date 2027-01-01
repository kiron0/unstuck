function solve(input: string) {
  const [, ...signs] = input.trim().split("\n")
  const name = signs.pop()!
  const width = signs[0].length
  if (width > 9 || signs.length > 5) throw new Error("Too many choices for this way")

  function ways(letter: number, from: number): number {
    if (letter === name.length) return 1
    let total = 0
    for (let column = from; column < width; column++) {
      for (const sign of signs) {
        if (sign[column] === name[letter]) total += ways(letter + 1, column + 1)
      }
    }
    return total
  }

  return ways(0, 0) % 1000000007
}
