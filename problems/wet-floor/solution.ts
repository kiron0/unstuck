function solve(input: string) {
  const [size, ...lines] = input.trim().split("\n")
  const columns = Number(size.split(" ")[1])
  const room = lines.join("")
  const charger = room.indexOf("P")

  const dry = [...room].map((kind) => kind !== "#")
  const near = [...room].map((_, square) => {
    const around = [square - columns, square + columns]
    if (square % columns) around.push(square - 1)
    if ((square + 1) % columns) around.push(square + 1)
    return around.filter((other) => dry[other])
  })

  const open = (square: number) => near[square].filter((other) => dry[other]).length
  const alive = (from: number, next: number) =>
    near[from].every((other) => !dry[other] || other === next || open(other) > (other === charger ? 0 : 1))

  const mop = (square: number, left: number): number => {
    if (square === charger) return left ? 0 : 1
    dry[square] = false
    let routes = 0
    for (const next of near[square]) {
      if (dry[next] && alive(square, next)) routes += mop(next, left - 1)
    }
    dry[square] = true
    return routes
  }

  return mop(room.indexOf("D"), dry.filter(Boolean).length - 1)
}
