function solve(input: string) {
  const code = input.trim()
  const total = new Map<string, bigint>()
  for (let i = 0; i < code.length; i++) {
    if (!/[a-z]/.test(code[i])) continue
    let factor = 1n
    let depth = 0
    for (let j = i; j >= 0; j--) {
      if (code[j] === ")") depth++
      if (code[j] !== "(") continue
      if (depth-- > 0) continue
      depth = 0
      factor *= BigInt(code.slice(Math.max(0, j - 4), j).match(/\d+$/)![0])
    }
    total.set(code[i], (total.get(code[i]) ?? 0n) + factor)
  }
  const [letter, count] = [...total].sort(([a, x], [b, y]) => (x === y ? (a < b ? -1 : 1) : x > y ? -1 : 1))[0]
  return `${letter} ${count}`
}
