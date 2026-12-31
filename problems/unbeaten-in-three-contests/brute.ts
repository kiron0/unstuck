function solve(input: string) {
  const [[n], ...bakers] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many bakers for this way")
  return String(bakers.filter((baker) => !bakers.some((other) => other.every((place, i) => place < baker[i]))).length)
}
