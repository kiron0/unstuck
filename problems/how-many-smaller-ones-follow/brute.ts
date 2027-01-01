function solve(input: string) {
  const [[n], weights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many pairs for this way")
  return weights.map((weight, i) => weights.slice(i + 1).filter((other) => other < weight).length).join(" ")
}
