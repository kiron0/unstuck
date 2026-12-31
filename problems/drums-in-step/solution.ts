function solve(input: string) {
  const [, beats] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  beats.sort((a, b) => a - b)
  const most = beats[beats.length - 1]
  const best = new Int32Array(most + 1).fill(1)
  let largest = 0

  for (const beat of beats) {
    largest = Math.max(largest, best[beat])
    for (let multiple = 2 * beat; multiple <= most; multiple += beat) {
      best[multiple] = Math.max(best[multiple], best[beat] + 1)
    }
  }

  return largest
}
