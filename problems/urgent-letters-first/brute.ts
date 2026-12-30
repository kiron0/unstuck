function solve(input: string) {
  const [[n], letters] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 500) throw new Error("Too many letters for this way")
  const line = letters.map((letter, i) => ({ letter, place: i + 1 }))
  const done: number[] = []
  while (line.length) {
    const front = line.shift()!
    if (line.some(({ letter }) => letter > front.letter)) line.push(front)
    else done.push(front.place)
  }
  return done.join(" ")
}
