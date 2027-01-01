function solve(input: string) {
  const [, ...field] = input.trim().split("\n")
  const posts: [number, number][] = []
  const ends: [number, number][] = [[0, 0], [0, 0]]
  field.forEach((line, row) => {
    [...line].forEach((square, column) => {
      if (square === "#") posts.push([row, column])
      if (square === "A") ends[0] = [row, column]
      if (square === "B") ends[1] = [row, column]
    })
  })
  if (posts.length > 11) throw new Error("Too many choices for this way")
  let best = -1
  for (let dark = 0; dark < 1 << posts.length; dark++) {
    const count = [...dark.toString(2)].filter((digit) => digit === "1").length
    if (best !== -1 && count >= best) continue
    const open = posts.filter((_, i) => !((dark >> i) & 1))
    const reached = [ends[0]]
    for (const [row, column] of reached) {
      for (const post of [...open, ends[1]]) {
        if (!reached.includes(post) && (post[0] === row || post[1] === column)) reached.push(post)
      }
    }
    if (!reached.includes(ends[1])) best = count
  }
  return best
}
