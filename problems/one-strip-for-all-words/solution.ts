function solve(input: string) {
  const [, ...list] = input.trim().split("\n")
  const words = [...new Set(list)].filter((word, _, all) => !all.some((other) => other !== word && other.includes(word)))
  const n = words.length

  const extra = words.map((before) =>
    words.map((word) => {
      let shared = Math.min(before.length, word.length)
      while (!before.endsWith(word.slice(0, shared))) shared--
      return word.length - shared
    })
  )

  const best = Array.from({ length: 1 << n }, () => new Array<number>(n).fill(Infinity))
  words.forEach((word, i) => {
    best[1 << i][i] = word.length
  })
  for (let used = 1; used < 1 << n; used++) {
    for (let last = 0; last < n; last++) {
      if (best[used][last] === Infinity) continue
      for (let next = 0; next < n; next++) {
        if ((used >> next) & 1) continue
        const more = best[used | (1 << next)]
        more[next] = Math.min(more[next], best[used][last] + extra[last][next])
      }
    }
  }

  return Math.min(...best[(1 << n) - 1])
}
