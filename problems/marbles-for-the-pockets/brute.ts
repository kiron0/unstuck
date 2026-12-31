function solve(input: string) {
  const [[n, k], pockets] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * k * k > 20000000) throw new Error("Too many marbles for this way")
  let ways = [1, ...new Array<number>(k).fill(0)]
  for (const limit of pockets) {
    ways = ways.map((_, used) => {
      let sum = 0
      for (let here = 0; here <= Math.min(limit, used); here++) sum = (sum + ways[used - here]) % 1000000007
      return sum
    })
  }
  return String(ways[k])
}
