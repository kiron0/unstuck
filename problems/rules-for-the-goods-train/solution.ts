function solve(input: string) {
  const [rule, , ...trains] = input.trim().split("\n")
  const pieces = rule.match(/.\*?/g)!

  const fits = (train: string) => {
    let before = [true]
    pieces.forEach((piece, j) => before.push(before[j] && piece.length === 2))

    for (const wagon of train) {
      const now = [false]
      pieces.forEach((piece, j) => {
        const same = piece[0] === "." || piece[0] === wagon
        const takes = piece.length === 2 ? before[j + 1] : before[j]
        const empty = piece.length === 2 && now[j]
        now.push(empty || (same && takes))
      })
      before = now
    }

    return before[pieces.length]
  }

  return trains.map((train) => (fits(train) ? "yes" : "no")).join("\n")
}
