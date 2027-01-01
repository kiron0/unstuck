function solve(input: string) {
  const [[n], ...platforms] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const viaLeft = new Array<number>(n).fill(0)
  const viaRight = new Array<number>(n).fill(0)
  for (let i = 0; i < n; i++) {
    const [left, right] = platforms[i].map((platform) => platform - 1)
    if (left > 0) {
      viaLeft[left] = viaRight[i] + 1
    }
    if (right > 0) {
      viaRight[right] = viaLeft[i] + 1
    }
  }
  return [...viaLeft, ...viaRight].reduce((best, length) => Math.max(best, length), 0)
}
