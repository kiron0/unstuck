function solve(input: string) {
  const [[n], clocks] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let noisy = 0
  for (let minute = 1; minute <= n; minute++) if (clocks.some((rhythm) => minute % rhythm === 0)) noisy++
  return noisy
}
