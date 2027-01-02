function solve(input: string) {
  const [[t], ...tents] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (t > 2000) throw new Error("Too many tents for this way")
  const answers = tents.map((numbers) => {
    const pegs = [0, 2, 4, 6].map((i) => [numbers[i], numbers[i + 1]])
    for (const b of pegs) {
      for (const d of pegs) {
        const [x, y] = pegs[0]
        const right = [b[0] - x, b[1] - y]
        if (right[0] === 0 && right[1] === 0) continue
        if (d[0] - x !== -right[1] || d[1] - y !== right[0]) continue
        const last = [b[0] - right[1], b[1] + right[0]]
        const others = pegs.slice(1).filter((peg) => peg !== b && peg !== d)
        if (others.length === 1 && others[0][0] === last[0] && others[0][1] === last[1]) return "yes"
      }
    }
    return "no"
  })
  return answers.join("\n")
}
