function solve(input: string) {
  const [[n], places] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const order = places.map((_, friend) => friend).sort((a, b) => places[a] - places[b])

  const total = places.reduce((sum, place) => sum + place, 0)
  const answers = new Array<number>(n)
  let before = 0
  for (let i = 0; i < n; i++) {
    const place = places[order[i]]
    const after = total - before - place
    const left = place * i - before
    const right = after - place * (n - 1 - i)
    answers[order[i]] = left + right
    before += place
  }

  return answers.join(" ")
}
