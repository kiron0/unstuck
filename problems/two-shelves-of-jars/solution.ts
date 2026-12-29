function solve(input: string) {
  const [, one, two, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const answers = questions.map(([a, b, c, d, k]) => {
    const first = b - a + 1
    const second = d - c + 1
    let low = Math.max(0, k - second)
    let high = Math.min(k, first)
    while (low < high) {
      const x = (low + high) >> 1
      if (one[a - 1 + x] < two[c - 1 + k - x - 1]) low = x + 1
      else high = x
    }
    const lastOne = low > 0 ? one[a - 1 + low - 1] : 0
    const lastTwo = low < k ? two[c - 1 + k - low - 1] : 0
    return Math.max(lastOne, lastTwo)
  })

  return answers.join("\n")
}
