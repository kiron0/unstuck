function solve(input: string) {
  const [melody, limit] = input.trim().split("\n")
  const k = Number(limit)

  const size = 2 * melody.length
  const next = new Int32Array(26 * size)
  const length = new Int32Array(size)
  const link = new Int32Array(size)
  link[0] = -1
  let states = 1
  let last = 0
  for (let i = 0; i < melody.length; i++) {
    const note = melody.charCodeAt(i) - 97
    const state = states++
    length[state] = i + 1

    let at = last
    while (at >= 0 && !next[26 * at + note]) {
      next[26 * at + note] = state
      at = link[at]
    }
    if (at >= 0) {
      const found = next[26 * at + note]
      let short = found
      if (length[found] > length[at] + 1) {
        short = states++
        length[short] = length[at] + 1
        link[short] = link[found]
        next.copyWithin(26 * short, 26 * found, 26 * found + 26)
        while (at >= 0 && next[26 * at + note] === found) {
          next[26 * at + note] = short
          at = link[at]
        }
        link[found] = short
      }
      link[state] = short
    }
    last = state
  }

  let jingles = 0
  for (let state = 1; state < states; state++) {
    const shorter = Math.max(length[link[state]], k - 1)
    jingles += Math.max(0, length[state] - shorter)
  }

  return jingles
}
