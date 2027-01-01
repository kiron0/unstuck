function solve(input: string) {
  const [[n], notes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let up = 1
  let down = 1
  for (let i = 1; i < n; i++) {
    if (notes[i] > notes[i - 1]) up = down + 1
    else if (notes[i] < notes[i - 1]) down = up + 1
  }

  return String(Math.max(up, down))
}
