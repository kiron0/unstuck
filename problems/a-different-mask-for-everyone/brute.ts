function solve(input: string) {
  const lists = input.trim().split("\n").slice(1).map((line) => line.split(" ").slice(1).map(Number))
  if (lists.reduce((product, list) => product * list.length, 1) > 3000000) throw new Error("Too many ways to walk through")
  const taken = new Set<number>()
  function choose(friend: number): number {
    if (friend === lists.length) return 1
    let count = 0
    for (const mask of lists[friend]) {
      if (taken.has(mask)) continue
      taken.add(mask)
      count += choose(friend + 1)
      taken.delete(mask)
    }
    return count
  }
  return choose(0) % 1000000007
}
