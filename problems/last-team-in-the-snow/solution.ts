function solve(input: string) {
  const ring = input.trim()
  const n = ring.length

  const red: number[] = []
  const blue: number[] = []
  for (let i = 0; i < n; i++) (ring[i] === "R" ? red : blue).push(i)

  let throws = 0
  while (throws < red.length && throws < blue.length) {
    const line = red[throws] < blue[throws] ? red : blue
    const time = line[throws]
    line.push(time + n)
    throws++
  }

  const left = Math.max(red.length, blue.length) - throws
  return `${red.length > blue.length ? "Red" : "Blue"} ${left}`
}
