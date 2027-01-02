function solve(input: string) {
  const [[, m], jars, wishes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (jars.length > 5 || m > 7) throw new Error("Too many ways for this way")
  const left = [...jars]
  function most(child: number): number {
    if (child === m) return 0
    let best = most(child + 1)
    for (let jar = 0; jar < left.length; jar++) {
      if (left[jar] < wishes[child]) continue
      left[jar] -= wishes[child]
      best = Math.max(best, 1 + most(child + 1))
      left[jar] += wishes[child]
    }
    return best
  }
  return most(0)
}
