function solve(input: string) {
  const [, ...events] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (events.reduce((sum, event) => sum + (event[0] === 1 ? event[2] : 0), 0) > 100000) throw new Error("Too many boxes for this way")
  let ramp: number[] = []
  const answers: number[] = []
  for (const [kind, first, second] of events) {
    if (kind === 1) {
      ramp = ramp.concat(new Array<number>(second).fill(first))
    } else {
      answers.push(ramp.slice(0, first).reduce((sum, weight) => sum + weight, 0))
      ramp = ramp.slice(first)
    }
  }
  return answers.join("\n")
}
