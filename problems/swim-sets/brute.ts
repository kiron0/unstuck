function solve(input: string) {
  const [n, k, d] = input.trim().split(" ").map(Number)
  if (n > 20) throw new Error("Too many lengths for this way")
  const count = (left: number, long: boolean): number => {
    if (left === 0) return long ? 1 : 0
    let plans = 0
    for (let set = 1; set <= Math.min(k, left); set++) plans += count(left - set, long || set >= d)
    return plans
  }
  return count(n, false) % 1000000007
}
