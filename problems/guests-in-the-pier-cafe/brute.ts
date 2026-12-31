function solve(input: string) {
  const [[n, w], times] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many guests for this way")
  return times.map((time, i) => times.slice(0, i + 1).filter((other) => other + w >= time).length).join("\n")
}
