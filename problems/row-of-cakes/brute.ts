function solve(input: string) {
  const [, ...cakes] = input.trim().split(/\s+/).map(Number)
  const play = (row: number[]): [number, number] => {
    if (!row.length) return [0, 0]
    const left = play(row.slice(1))
    const right = play(row.slice(0, -1))
    const takeLeft = row[0] + left[1]
    const takeRight = row[row.length - 1] + right[1]
    return takeLeft > takeRight ? [takeLeft, left[0]] : [takeRight, right[0]]
  }
  return play(cakes).join(" ")
}
