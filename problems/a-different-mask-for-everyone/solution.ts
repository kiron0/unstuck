function solve(input: string) {
  const lists = input.trim().split("\n").slice(1).map((line) => line.split(" ").slice(1).map(Number))
  const mod = 1000000007
  let ways = new Array<number>(1 << lists.length).fill(0)
  ways[0] = 1
  for (const mask of new Set(lists.flat())) {
    const next = [...ways]
    lists.forEach((list, friend) => {
      if (!list.includes(mask)) return
      const bit = 1 << friend
      ways.forEach((count, set) => {
        if (!(set & bit)) next[set | bit] = (next[set | bit] + count) % mod
      })
    })
    ways = next
  }
  return ways[ways.length - 1]
}
