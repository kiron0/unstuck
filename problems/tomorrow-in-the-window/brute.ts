function solve(input: string) {
  const [n, ...row] = input.trim().split(/\s+/).map(Number)
  if (n > 7) throw new Error("Too many numbers for this way")
  const orders: number[][] = []
  const build = (front: number[], left: number[]) => {
    if (!left.length) orders.push(front)
    left.forEach((number, i) => {
      if (left.indexOf(number) === i) build([...front, number], left.filter((_, j) => j !== i))
    })
  }
  build([], [...row].sort((one, other) => one - other))
  const today = orders.findIndex((order) => order.join(" ") === row.join(" "))
  return orders[(today + 1) % orders.length].join(" ")
}
