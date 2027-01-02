function solve(input: string) {
  const [[n, first], heights, next] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many floats for this way")
  const parade: number[] = []
  for (let float = first; float !== 0; float = next[float - 1]) parade.push(float)
  return parade.filter((float, i) => !parade.slice(i + 1).some((other) => heights[other - 1] > heights[float - 1])).join(" ")
}
