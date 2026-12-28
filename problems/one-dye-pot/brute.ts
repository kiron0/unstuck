function solve(input: string) {
  const [[n], ...clean] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const orders = (left: number[]): number[][] => (left.length ? left.flatMap((item) => orders(left.filter((other) => other !== item)).map((rest) => [item, ...rest])) : [[]])
  const totals = orders(Array.from({ length: n }, (_, i) => i)).map((order) => order.slice(1).reduce((sum, item, i) => sum + clean[order[i]][item], 0))
  return Math.min(...totals)
}
