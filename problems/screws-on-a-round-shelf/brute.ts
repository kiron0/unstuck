function solve(input: string) {
  const [[n, q], boxes, wishes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 20000000) throw new Error("Too many boxes and wishes for this way")
  return wishes
    .map((wish) => {
      let best = 0
      boxes.forEach((box, i) => {
        if (box >= wish && (!best || box < boxes[best - 1])) best = i + 1
      })
      return best
    })
    .join(" ")
}
