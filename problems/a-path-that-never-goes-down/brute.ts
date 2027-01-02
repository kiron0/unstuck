function solve(input: string) {
  const [[n, q], heights, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 5000000) throw new Error("Too many steps for this way")
  return questions
    .map(([a, b]) => {
      let bricks = 0
      let before = 0
      for (let place = a - 1; place < b; place++) {
        before = Math.max(before, heights[place])
        bricks += before - heights[place]
      }
      return bricks
    })
    .join("\n")
}
