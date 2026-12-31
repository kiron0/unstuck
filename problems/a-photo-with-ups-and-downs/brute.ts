function solve(input: string) {
  const [count, plan] = input.trim().split("\n")
  const n = Number(count)
  if (n > 9) throw new Error("Too many people for this way")
  const used = new Array<boolean>(n).fill(false)
  const place = (at: number, last: number): number => {
    if (at === n) return 1
    let ways = 0
    for (let height = 0; height < n; height++) {
      if (used[height]) continue
      if (at > 0 && height > last !== (plan[at - 1] === "U")) continue
      used[height] = true
      ways += place(at + 1, height)
      used[height] = false
    }
    return ways
  }
  return String(place(0, -1) % 1000000007)
}
