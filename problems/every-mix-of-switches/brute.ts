function solve(input: string) {
  const [[n], numbers] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 16) throw new Error("Too many switches for this way")
  let displays = [0]
  for (const number of numbers) displays = [...displays, ...displays.map((shown) => shown ^ number)]
  return String(displays.reduce((sum, shown) => sum + shown, 0) % 1000000007)
}
