function solve(input: string) {
  const [[n, m], needs, ...lists] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 5 || m > 5) throw new Error("Too many groups for this way")
  const load = new Array<number>(m).fill(0)
  let best = Infinity
  function choose(day: number, helper: number, missing: number) {
    if (missing === 0) {
      if (day === n) best = Math.min(best, Math.max(...load))
      else choose(day + 1, 0, needs[day])
      return
    }
    if (helper === m) return
    choose(day, helper + 1, missing)
    if (!lists[helper].slice(1).includes(day)) return
    load[helper]++
    choose(day, helper + 1, missing - 1)
    load[helper]--
  }
  choose(1, 0, needs[0])
  return best === Infinity ? -1 : best
}
