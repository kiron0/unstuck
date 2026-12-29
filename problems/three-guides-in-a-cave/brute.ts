function solve(input: string) {
  const [[n], first, second] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many halls for this way")
  const walk = (before: number[], between: number[]): number[] => {
    if (!before.length) return []
    const at = between.indexOf(before[0])
    const left = new Set(between.slice(0, at))
    const [one, other] = [before.filter((hall) => left.has(hall)), before.slice(1).filter((hall) => !left.has(hall))]
    return [...walk(one, between.slice(0, at)), ...walk(other, between.slice(at + 1)), before[0]]
  }
  return walk(first, second).join(" ")
}
