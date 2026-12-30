function solve(input: string) {
  const [[n, k], cards] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many postcards for this way")
  const left = cards.filter((card, i) => cards.slice(0, i).filter((other) => other === card).length < k)
  return `${left.length}\n${left.join(" ")}`
}
