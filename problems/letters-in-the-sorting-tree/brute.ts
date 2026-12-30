function solve(input: string) {
  const [[n], letters] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many letters for this way")
  type Box = { letter: number; left?: Box; right?: Box }
  let top: Box | undefined
  return letters
    .map((letter) => {
      let passed = 0
      if (!top) {
        top = { letter }
        return passed
      }
      let box: Box = top
      for (;;) {
        passed++
        const side = letter < box.letter ? "left" : "right"
        const next: Box | undefined = box[side]
        if (!next) {
          box[side] = { letter }
          return passed
        }
        box = next
      }
    })
    .join(" ")
}
