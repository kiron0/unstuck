function solve(input: string) {
  const [[n], plates] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 7) throw new Error("Too many plates for this way")
  const known = new Map<string, bigint[]>()

  const divisor = (a: bigint, b: bigint): bigint => (b === 0n ? a : divisor(b, a % b))
  const average = (table: number[]): bigint[] => {
    const key = table.join("")
    const old = known.get(key)
    if (old) return old
    const full = table.filter((plate) => plate > 0).length
    if (full === 0) return [0n, 1n]
    let top = BigInt(n)
    let bottom = 1n
    table.forEach((plate, i) => {
      if (plate === 0) return
      const [p, q] = average(table.map((other, k) => (k === i ? other - 1 : other)))
      top = top * q + p * bottom
      bottom *= q
      const common = divisor(top, bottom)
      top /= common
      bottom /= common
    })
    bottom *= BigInt(full)
    const common = divisor(top, bottom)
    const result = [top / common, bottom / common]
    known.set(key, result)
    return result
  }

  const mod = 998244353n
  const [p, q] = average(plates)
  let inverse = 1n
  let base = q % mod
  for (let exponent = mod - 2n; exponent > 0n; exponent /= 2n) {
    if (exponent % 2n) inverse = (inverse * base) % mod
    base = (base * base) % mod
  }
  return String(((p % mod) * inverse) % mod)
}
