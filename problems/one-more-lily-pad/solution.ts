function solve(input: string) {
  const [first, ...lines] = input.trim().split("\n")
  const [rows, columns] = first.split(" ").map(Number)
  const pond = lines.join("")
  const count = rows * columns

  const group = Array.from({ length: count }, (_, square) => square)
  const size = Array<number>(count).fill(1)
  const find = (square: number) => {
    while (group[square] !== square) square = group[square] = group[group[square]]
    return square
  }

  const pads = (square: number) => {
    const near: number[] = []
    if (square >= columns) near.push(square - columns)
    if (square % columns) near.push(square - 1)
    if ((square + 1) % columns) near.push(square + 1)
    if (square + columns < count) near.push(square + columns)
    return near.filter((other) => pond[other] === "o")
  }

  for (let square = 0; square < count; square++) {
    if (pond[square] === ".") continue
    for (const other of pads(square)) {
      let [large, small] = [find(square), find(other)]
      if (large === small) continue
      if (size[large] < size[small]) [large, small] = [small, large]
      group[small] = large
      size[large] += size[small]
    }
  }

  let best = 0
  let places = 0
  for (let square = 0; square < count; square++) {
    if (pond[square] === "o") continue
    const fields = new Set(pads(square).map(find))
    let total = 1
    for (const field of fields) total += size[field]
    if (total > best) [best, places] = [total, 0]
    if (total === best) places++
  }

  return places ? `${best} ${places}` : `${count} 0`
}
