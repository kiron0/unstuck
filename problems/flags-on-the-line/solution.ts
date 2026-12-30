function solve(input: string) {
  const [, flags] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const mod = 1000000007
  const ending = new Map<number, number>()
  let total = 0

  for (const flag of flags) {
    const fresh = total + 1
    total = (total + fresh - (ending.get(flag) ?? 0) + mod) % mod
    ending.set(flag, fresh)
  }

  return total
}
