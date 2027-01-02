function solve(input: string) {
  const [size, ...lines] = input.trim().split("\n")
  const n = Number(size.split(" ")[0])
  const points = new Map<number, number>()
  const newest = [0]
  const mark = 96

  function codes(end: string, start: string) {
    return [...[...end].map((letter) => letter.charCodeAt(0)), mark, ...[...start].map((letter) => letter.charCodeAt(0))]
  }

  lines.slice(0, n).forEach((word, i) => {
    const number = i + 1
    for (let cut = 0; cut < word.length; cut++) {
      let point = 0
      for (const code of codes(word.slice(cut), word)) {
        const step = point * 27 + code - mark
        let next = points.get(step)
        if (next === undefined) {
          next = newest.length
          newest.push(0)
          points.set(step, next)
        }
        point = next
        newest[point] = number
      }
    }
  })

  return lines
    .slice(n)
    .map((line) => {
      const [start, end] = line.split(" ")
      let point: number | undefined = 0
      for (const code of codes(end, start)) {
        point = points.get(point * 27 + code - mark)
        if (point === undefined) return 0
      }
      return newest[point]
    })
    .join("\n")
}
