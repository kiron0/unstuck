function solve(input: string) {
  const [[n, k], ...guests] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * k > 5000000) throw new Error("Too many guests for this way")
  let best = [0, ...new Array<number>(k).fill(Infinity)]
  for (const [coast, hills] of guests) {
    best = best.map((price, seats) => Math.min(price + hills, seats ? best[seats - 1] + coast : Infinity))
  }
  return String(best[k])
}
