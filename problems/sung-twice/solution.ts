const BASE = 131
const MODS = [94906249, 94906247]

function solve(input: string) {
  const song = input.trim()
  const n = song.length

  const values = MODS.map((mod) => {
    const value = [0]
    const power = [1]
    for (let i = 0; i < n; i++) {
      value.push((value[i] * BASE + song.charCodeAt(i) - 96) % mod)
      power.push((power[i] * BASE) % mod)
    }
    return (from: number, to: number) => (value[to] - ((value[from] * power[to - from]) % mod) + mod) % mod
  })

  const firstStart = (length: number) => {
    const known = new Map<number, number>()
    let start = Infinity
    for (let i = 0; i + length <= n; i++) {
      const key = values[0](i, i + length) * MODS[1] + values[1](i, i + length)
      if (known.has(key)) start = Math.min(start, known.get(key)!)
      else known.set(key, i + 1)
    }
    return start
  }

  let works = 0
  let fails = n
  while (fails - works > 1) {
    const middle = (works + fails) >> 1
    if (firstStart(middle) < Infinity) works = middle
    else fails = middle
  }

  return works ? `${works} ${firstStart(works)}` : "0 0"
}
