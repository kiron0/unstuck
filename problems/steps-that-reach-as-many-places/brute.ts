function solve(input: string) {
  const [, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (questions.some(([, m]) => m > 300)) throw new Error("Too many places for this way")

  function visited(step: number, m: number) {
    const places = new Set<number>()
    for (let place = 0; !places.has(place); place = (place + step) % m) places.add(place)
    return places.size
  }

  return questions
    .map(([a, m]) => {
      const wanted = visited(a, m)
      return Array.from({ length: m }, (_, step) => visited(step, m)).filter((size) => size === wanted).length
    })
    .join("\n")
}
