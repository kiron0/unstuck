function solve(input: string) {
  const [, amounts, tins] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const known = new Map<string, boolean>()
  const next = (state: number[]) =>
    state.flatMap((tin, i) => amounts.filter((amount) => amount <= tin).map((amount) => state.with(i, tin - amount)))
  const wins = (state: number[]): boolean => {
    const key = state.join(" ")
    let result = known.get(key)
    if (result === undefined) {
      result = next(state).some((after) => !wins(after))
      known.set(key, result)
    }
    return result
  }
  return next(tins).filter((after) => !wins(after)).length
}
