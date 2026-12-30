function solve(input: string) {
  const [[n, q], row, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const cards = [0, ...row]
  const size = Math.ceil((1.5 * n) / Math.sqrt(q))
  const block = questions.map(([first]) => Math.floor(first / size))
  const order = questions.map((_, i) => i).sort((one, other) => {
    if (block[one] !== block[other]) return block[one] - block[other]
    const ends = questions[one][1] - questions[other][1]
    return block[one] % 2 ? -ends : ends
  })

  const count = new Int32Array(100001)
  const answers: number[] = []
  let from = 1
  let to = 0
  let pairs = 0
  for (const question of order) {
    const [first, last] = questions[question]
    while (from > first) pairs += count[cards[--from]]++
    while (to < last) pairs += count[cards[++to]]++
    while (from < first) pairs -= --count[cards[from++]]
    while (to > last) pairs -= --count[cards[to--]]
    answers[question] = pairs
  }

  return answers.join("\n")
}
