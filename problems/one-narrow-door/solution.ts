function solve(input: string) {
  const [[n], arrival, direction] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const out = 1
  const lines: number[][] = [[], []]
  direction.forEach((side, person) => lines[side].push(person))
  const front = [0, 0]
  const nextArrival = (side: number) => (front[side] < lines[side].length ? arrival[lines[side][front[side]]] : Infinity)

  const passed = new Array<number>(n)
  let time = 0
  let lastUse = -1
  let lastSide = out
  for (let done = 0; done < n; done++) {
    time = Math.max(time, Math.min(nextArrival(0), nextArrival(1)))
    const favoured = lastUse === time - 1 ? lastSide : out
    const side = nextArrival(favoured) <= time ? favoured : 1 - favoured
    passed[lines[side][front[side]]] = time
    front[side]++
    lastUse = time
    lastSide = side
    time++
  }
  return passed.join(" ")
}
