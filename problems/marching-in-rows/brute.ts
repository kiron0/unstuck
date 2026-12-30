function solve(input: string) {
  const [n, ...groups] = input.trim().split(/\s+/).map(Number)
  if (n > 2500) throw new Error("Too many groups for this way")
  const common = (a: number, b: number): number => (b ? common(b, a % b) : a)
  let [best, start] = [0, 0]
  for (let first = 0; first < n; first++) {
    let divisor = 0
    for (let last = first; last < n; last++) {
      divisor = common(divisor, groups[last])
      if (divisor === 1) break
      if (last - first + 1 > best) [best, start] = [last - first + 1, first + 1]
    }
  }
  return best ? `${best} ${start}` : 0
}
