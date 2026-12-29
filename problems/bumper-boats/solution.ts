function solve(input: string) {
  const [, numbers, directions] = input.trim().split("\n")
  const energy = numbers.split(" ").map(Number)

  const waiting: number[] = []
  for (let boat = 0; boat < energy.length; boat++) {
    if (directions[boat] === ">") {
      waiting.push(boat)
      continue
    }
    while (waiting.length && energy[boat] > 0) {
      const other = waiting[waiting.length - 1]
      const loss = Math.min(energy[boat], energy[other])
      energy[boat] -= loss
      energy[other] -= loss
      if (!energy[other]) waiting.pop()
    }
  }

  const moving = energy.flatMap((left, boat) => (left ? [`${boat + 1} ${left}`] : []))
  return moving.length ? moving.join("\n") : 0
}
