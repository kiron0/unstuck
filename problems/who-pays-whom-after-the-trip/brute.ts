function solve(input: string) {
  const [[n], ...notes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 8) throw new Error("Too many groups for this way")
  const balance = new Array<number>(n).fill(0)
  for (const [a, b, coins] of notes) {
    balance[a - 1] += coins
    balance[b - 1] -= coins
  }
  const open = balance.filter((value) => value !== 0)
  let most = 0
  function share(friend: number, groups: number[]) {
    if (friend === open.length) {
      if (groups.every((sum) => sum === 0)) most = Math.max(most, groups.length)
      return
    }
    groups.forEach((sum, i) => share(friend + 1, groups.map((other, j) => (i === j ? sum + open[friend] : other))))
    share(friend + 1, [...groups, open[friend]])
  }
  share(0, [])
  return open.length - most
}
