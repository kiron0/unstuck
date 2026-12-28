function solve(input: string) {
  const [, ...bowls] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const packed = (outer: number[]): number => 1 + Math.max(0, ...bowls.filter((bowl) => bowl[0] < outer[0] && bowl[1] < outer[1]).map(packed))
  return Math.max(...bowls.map(packed))
}
