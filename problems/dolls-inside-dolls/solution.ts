const mod = 1000000007

function solve(input: string) {
  const [, row] = input.trim().split("\n")

  const open = [0]
  for (let i = 0; i < row.length; i++) {
    if (row[i] === "(") {
      open.push(0)
      continue
    }
    const inside = open.pop()!
    const outer = open.pop()!
    const value = row[i - 1] === "(" ? 1 : 2 * inside
    open.push((outer + value) % mod)
  }

  return String(open[0] % mod)
}
