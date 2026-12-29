function solve(input: string) {
  const [size, ...lines] = input.trim().split("\n")
  const n = Number(size.split(" ")[0])

  const front = Array<number>(n + 1).fill(0)
  const behind = Array<number>(n + 1).fill(0)
  for (const line of lines) {
    const step = line.split(" ")
    const [a, b] = [Number(step[1]), Number(step[2])]
    if (step[0] === "join") {
      behind[a] = b
      front[b] = a
    } else {
      behind[front[a]] = 0
      front[a] = 0
    }
  }

  const trains: string[] = []
  for (let first = 1; first <= n; first++) {
    if (front[first]) continue
    const cars: number[] = []
    for (let car = first; car; car = behind[car]) cars.push(car)
    trains.push(cars.join(" "))
  }

  return trains.join("\n")
}
