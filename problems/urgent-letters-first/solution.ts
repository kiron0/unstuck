function solve(input: string) {
  const [, letters] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const levels = new Map<number, number[]>()
  letters.forEach((letter, i) => {
    const level = levels.get(letter)
    if (level) level.push(i + 1)
    else levels.set(letter, [i + 1])
  })

  const done: number[] = []
  let last = 0
  for (const [, level] of [...levels].sort(([one], [other]) => other - one)) {
    const start = Math.max(0, level.findIndex((place) => place > last))
    for (let i = 0; i < level.length; i++) {
      last = level[(start + i) % level.length]
      done.push(last)
    }
  }
  return done.join(" ")
}
