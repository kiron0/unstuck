function solve(input: string) {
  const [[n, most], weights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000 || most > 25) throw new Error("Too many sums for this way")
  const all = 2 ** (most + 1) - 1
  const add = (sums: number, weight: number) => (weight > most ? sums : (sums | (sums << weight)) & all)
  const start = weights.reduce(add, 1)
  const works = (sums: number, from: number, left: number): boolean => {
    if (!left) return sums === all
    for (let weight = from; weight <= most; weight++) if (works(add(sums, weight), weight, left - 1)) return true
    return false
  }
  let bought = 0
  while (!works(start, 1, bought)) bought++
  return bought
}
