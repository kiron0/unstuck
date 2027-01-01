function solve(input: string) {
  const [, ...doughs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  doughs.sort((x, y) => y[1] - x[1])

  let clock = 0
  let ready = 0
  for (const [knead, rise] of doughs) {
    clock += knead
    ready = Math.max(ready, clock + rise)
  }

  return String(ready)
}
