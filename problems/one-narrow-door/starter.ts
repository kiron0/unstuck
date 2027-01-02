function solve(input: string) {
  const [[n], arrival, direction] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const passed = new Array<number>(n).fill(-1)

  return passed.join(" ")
}
