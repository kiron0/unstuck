function solve(input: string) {
  const [[n], notes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many people for this way")
  let boxes = new Set(["0 0"])
  for (let i = 0; i < n; i++) {
    const next = new Set<string>()
    for (const box of boxes) {
      const [fives, tens] = box.split(" ").map(Number)
      const options =
        notes[i] === 5 ? [[fives + 1, tens]] : notes[i] === 10 ? [[fives - 1, tens + 1]] : [[fives - 1, tens - 1], [fives - 3, tens]]
      for (const [a, b] of options) if (a >= 0 && b >= 0) next.add(`${a} ${b}`)
    }
    if (!next.size) return i
    boxes = next
  }
  return n
}
