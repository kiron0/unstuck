function solve(input: string) {
  const [[k, n, m], hats, scarves] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m > 10000000) throw new Error("Too many gifts for this way")
  const gifts = Array<number>(2 * k + 1).fill(0)
  for (const hat of hats) for (const scarf of scarves) gifts[hat + scarf]++
  return gifts.slice(2).join(" ")
}
