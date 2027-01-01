function solve(input: string) {
  const [, ...lines] = input.trim().split("\n")
  const codes = lines.map((line) => line.trim())
  const digits = codes.reduce((sum, code) => sum + code.length, 0)
  const next = new Int32Array(10 * (digits + 1))
  const ends = new Uint8Array(digits + 1)

  let places = 1
  for (const code of codes) {
    let place = 0
    for (const digit of code) {
      const way = 10 * place + Number(digit)
      if (next[way] === 0) next[way] = places++
      place = next[way]
    }
    ends[place] = 1
  }

  function opensEarly(code: string) {
    let place = 0
    for (const digit of code.slice(0, -1)) {
      place = next[10 * place + Number(digit)]
      if (ends[place]) return true
    }
    return false
  }

  return String(codes.filter(opensEarly).length)
}
