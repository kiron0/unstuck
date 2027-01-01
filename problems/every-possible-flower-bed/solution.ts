function solve(input: string) {
  const [first, ...rows] = input.trim().split("\n")
  const width = Number(first.split(" ")[1])
  const heights = new Array<number>(width).fill(0)
  let beds = 0

  for (const row of rows) {
    const groups: { height: number; columns: number }[] = []
    let sum = 0
    for (let i = 0; i < width; i++) {
      const field = row[i]
      heights[i] = field === "." ? heights[i] + 1 : 0
      const height = heights[i]
      let columns = 1
      while (groups.length > 0 && groups[groups.length - 1].height >= height) {
        const higher = groups.pop()!
        columns += higher.columns
        sum -= higher.height * higher.columns
      }
      groups.push({ height, columns })
      sum += height * columns
      beds += sum
    }
  }

  return beds
}
