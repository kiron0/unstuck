function solve(input: string) {
  const [[n], here, needed, ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const homes = here.flatMap((count, village) => new Array<number>(Math.min(count, 9)).fill(village))
  if (homes.length > 7 || here.some((count) => count > 7)) throw new Error("Too many choices for this way")
  const choices = Array.from({ length: n }, (_, village) => [
    ...new Set([
      village,
      ...roads.filter(([a]) => a === village + 1).map(([, b]) => b - 1),
      ...roads.filter(([, b]) => b === village + 1).map(([a]) => a - 1),
    ]),
  ])
  const left = [...needed]

  function most(helper: number): number {
    if (helper === homes.length) return 0
    let best = 0
    for (const village of choices[homes[helper]]) {
      const useful = left[village] > 0
      left[village]--
      best = Math.max(best, Number(useful) + most(helper + 1))
      left[village]++
    }
    return best
  }

  return most(0)
}
