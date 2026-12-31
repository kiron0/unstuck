function solve(input: string) {
  const [[n], notes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2500) throw new Error("The melody is too long for this way")
  const up = new Array<number>(n).fill(1)
  const down = new Array<number>(n).fill(1)
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if (notes[j] < notes[i]) up[i] = Math.max(up[i], down[j] + 1)
      if (notes[j] > notes[i]) down[i] = Math.max(down[i], up[j] + 1)
    }
  }
  return String(Math.max(...up, ...down))
}
