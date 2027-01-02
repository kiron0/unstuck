function solve(input: string) {
  const [[n, m], ...plates] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const eaten = new Array<number>(n).fill(0)

  return eaten.join("\n")
}
