function solve(input: string) {
  const [[, first], ...cards] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const loads = [0, ...cards.map(([load]) => load)]
  const behind = [0, ...cards.map(([, next]) => next)]

  const join = (early: number, late: number) => {
    let last = 0
    while (early && late) {
      if (loads[early] <= loads[late]) {
        behind[last] = early
        last = early
        early = behind[early]
      } else {
        behind[last] = late
        last = late
        late = behind[late]
      }
    }
    behind[last] = early || late
    return behind[0]
  }

  const shelf: number[] = []
  let mule = first
  while (mule) {
    let line = mule
    mule = behind[mule]
    behind[line] = 0

    let place = 0
    while (shelf[place]) {
      line = join(shelf[place], line)
      shelf[place++] = 0
    }
    shelf[place] = line
  }

  const order: number[] = []
  const front = shelf.reduce((line, earlier) => join(earlier, line), 0)
  for (mule = front; mule; mule = behind[mule]) order.push(mule)
  return order.join(" ")
}
