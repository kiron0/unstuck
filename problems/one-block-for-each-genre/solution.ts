function solve(input: string) {
  const songs = input.trim().split("\n")[1].split(" ").map(Number)
  const prime = 998244353
  const sets = 1 << 10
  const endingWith = Array.from({ length: 11 }, () => new Array<number>(sets).fill(0))
  const total = new Array<number>(sets).fill(0)
  total[0] = 1

  for (const genre of songs) {
    const bit = 1 << (genre - 1)
    for (let used = 0; used < sets; used++) {
      if ((used & bit) === 0) continue
      const added = endingWith[genre][used] + total[used ^ bit]
      endingWith[genre][used] = (endingWith[genre][used] + added) % prime
      total[used] = (total[used] + added) % prime
    }
  }
  return total.slice(1).reduce((sum, ways) => (sum + ways) % prime, 0)
}
