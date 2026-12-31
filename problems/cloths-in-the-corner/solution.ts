function solve(input: string) {
  const [[n], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const size = 1000000
  const counts = new Int32Array(size + 1)
  const below = (depth: number) => {
    let sum = 0
    for (let i = depth; i > 0; i &= i - 1) sum += counts[i]
    return sum
  }

  const cloths = lines.slice(0, n).sort((one, other) => other[0] - one[0])
  const spots = lines.slice(n).map(([x, y], place) => ({ x, y, place }))
  spots.sort((one, other) => other.x - one.x)

  const answers: number[] = []
  let next = 0
  for (const { x, y, place } of spots) {
    for (; next < n && cloths[next][0] >= x; next++) {
      for (let i = cloths[next][1]; i <= size; i += i & -i) counts[i]++
    }
    answers[place] = next - below(y - 1)
  }

  return answers.join("\n")
}
