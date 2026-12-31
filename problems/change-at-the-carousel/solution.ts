function solve(input: string) {
  const [[n], notes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let fives = 0
  let tens = 0

  for (let i = 0; i < n; i++) {
    if (notes[i] === 5) fives++
    else if (notes[i] === 10) {
      if (!fives) return i
      fives--
      tens++
    } else {
      const tensBack = tens > 0 ? 1 : 0
      const fivesBack = 3 - 2 * tensBack
      if (fives < fivesBack || tens < tensBack) return i
      tens -= tensBack
      fives -= fivesBack
    }
  }

  return n
}
