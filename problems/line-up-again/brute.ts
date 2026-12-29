function solve(input: string) {
  const [[n], ...people] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 7) {
    const line = Array<number>(n).fill(0)
    for (const [height, front] of people.sort((one, other) => one[0] - other[0] || other[1] - one[1])) {
      const empty = line.flatMap((value, place) => (value ? [] : [place]))
      line[empty[front]] = height
    }
    return line.join(" ")
  }
  const build = (line: number[][], left: number[][]): string => {
    if (!left.length) return line.map(([height]) => height).join(" ")
    for (const person of left) {
      if (line.filter(([height]) => height >= person[0]).length !== person[1]) continue
      const result = build([...line, person], left.filter((other) => other !== person))
      if (result) return result
    }
    return ""
  }
  return build([], people)
}
