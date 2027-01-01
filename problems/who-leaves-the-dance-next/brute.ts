function solve(input: string) {
  const [, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const total = questions.reduce((sum, [n]) => sum + n, 0)
  if (total > 300000) throw new Error("Too many dancers for this way")
  return questions
    .map(([n, k]) => {
      const ring = Array.from({ length: n }, (_, i) => i + 1)
      let at = 0
      for (let left = k; ; ) {
        if (at < ring.length - 1) ring.push(ring[at++])
        if (--left === 0) return ring[at]
        at++
      }
    })
    .join("\n")
}
