function solve(input: string) {
  const [[n, m], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const people = lines.map(([price, , ...languages]) => ({ price, languages }))

  return -1
}
