function solve(input: string) {
  const [[n], ...visitors] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 20) throw new Error("Too many lamps for this way")
  for (let i = 0; i < 2 ** n; i++) {
    const lamps = i.toString(2).padStart(n, "0")
    if (visitors.every((wishes) => wishes.some((wish) => lamps[Math.abs(wish) - 1] === (wish > 0 ? "1" : "0")))) return lamps
  }
  return "-1"
}
