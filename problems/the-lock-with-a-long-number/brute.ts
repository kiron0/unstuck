function solve(input: string) {
  const [numbers, pulls] = input.trim().split("\n")
  if (pulls.length > 4) throw new Error("Too many pulls for this way")
  const [a, m] = numbers.split(" ").map(BigInt)
  let shown = 1n % m
  for (let i = 0; i < Number(pulls); i++) shown = (shown * a) % m
  return shown
}
