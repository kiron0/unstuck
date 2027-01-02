function solve(input: string) {
  const [, days] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const answers = days.map(() => 0)
  const first: number[] = []
  const second: number[] = []
  days.forEach((warmth, day) => {
    while (second.length > 0 && days[second[second.length - 1]] < warmth) {
      const waiting = second.pop()!
      answers[waiting] = day - waiting
    }
    const moved: number[] = []
    while (first.length > 0 && days[first[first.length - 1]] < warmth) moved.push(first.pop()!)
    for (const waiting of moved.reverse()) second.push(waiting)
    first.push(day)
  })
  return answers.join(" ")
}
