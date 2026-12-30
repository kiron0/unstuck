function solve(input: string) {
  const [, ...machines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const press = ([p, a, b]: number[]) => {
    if (b === 1) return 0
    const size = Math.ceil(Math.sqrt(p))
    const after = new Map<number, number>()
    let value = b
    let jump = 1
    for (let presses = 0; presses < size; presses++) {
      after.set(value, presses)
      value = (value * a) % p
      jump = (jump * a) % p
    }

    let shown = 1
    for (let jumps = 1; jumps <= size; jumps++) {
      shown = (shown * jump) % p
      const presses = after.get(shown)
      if (presses !== undefined) return jumps * size - presses
    }
    return -1
  }

  return machines.map(press).join("\n")
}
