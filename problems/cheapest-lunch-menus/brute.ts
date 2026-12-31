function solve(input: string) {
  const [[n, m, k], dishes, sweets] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m > 1000000) throw new Error("Too many menus for this way")
  const prices = dishes.flatMap((dish) => sweets.map((sweet) => dish + sweet))
  return prices.sort((a, b) => a - b).slice(0, k).join(" ")
}
