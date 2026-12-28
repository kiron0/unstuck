function solve(input: string) {
  const [, ...wood] = input.trim().split("\n")
  const n = wood.length
  const orders = (left: number[]): number[][] => (left.length ? left.flatMap((item) => orders(left.filter((other) => other !== item)).map((rest) => [item, ...rest])) : [[]])
  return orders(Array.from({ length: n }, (_, i) => i)).filter((order) =>
    order.every((column, row) => wood[row][column] === "T" && order.every((other, above) => above >= row || Math.abs(other - column) !== row - above)),
  ).length
}
