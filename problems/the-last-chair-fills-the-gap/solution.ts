function solve(input: string) {
  const [, ...events] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const chairs: number[] = []
  const places = new Map<number, number>()

  function come(person: number) {
    if (places.has(person)) return
    places.set(person, chairs.length)
    chairs.push(person)
  }

  function leave(person: number) {
    const place = places.get(person)
    if (place === undefined) return
    const last = chairs.pop()!
    if (last !== person) {
      chairs[place] = last
      places.set(last, place)
    }
    places.delete(person)
  }

  const answers: number[] = []
  for (const [kind, value] of events) {
    if (kind === 1) come(value)
    else if (kind === 2) leave(value)
    else answers.push(chairs[value - 1] ?? 0)
  }

  return answers.join("\n")
}
