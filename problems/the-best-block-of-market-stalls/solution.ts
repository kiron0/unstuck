function solve(input: string) {
  const [, ...rows] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let best = -Infinity
  let places = 0

  for (let top = 0; top < rows.length; top++) {
    const sums = rows[top].map(() => 0)
    for (let bottom = top; bottom < rows.length; bottom++) {
      const row = rows[bottom]
      let money = 0
      let width = 0
      for (let i = 0; i < row.length; i++) {
        sums[i] += row[i]
        if (money <= 0) money = width = 0
        money += sums[i]
        width++
        const size = width * (bottom - top + 1)
        if (money > best || (money === best && size < places)) {
          best = money
          places = size
        }
      }
    }
  }

  return `${best} ${places}`
}
