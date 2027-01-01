function quietest(radios: number[], place: number): number {
  if (place < 0) return 0
  const on = radios.filter((radio) => (radio >> place) & 1)
  const off = radios.filter((radio) => !((radio >> place) & 1))
  if (on.length === 0 || off.length === 0) return quietest(radios, place - 1)
  return 2 ** place + Math.min(quietest(on, place - 1), quietest(off, place - 1))
}

function solve(input: string) {
  const [, radios] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  return quietest([...new Set(radios)], 29)
}
