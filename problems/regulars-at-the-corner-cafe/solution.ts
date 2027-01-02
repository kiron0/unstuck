function solve(input: string) {
  const [[n], guests] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const visits = new Map<number, number>()
  const untilNow = guests.map((guest) => {
    const count = (visits.get(guest) ?? 0) + 1
    visits.set(guest, count)
    return count
  })

  const tree = new Int32Array(n + 1)
  function add(count: number) {
    for (let i = count; i <= n; i += i & -i) tree[i]++
  }
  function storedBelow(count: number) {
    let sum = 0
    for (let i = count - 1; i > 0; i -= i & -i) sum += tree[i]
    return sum
  }

  let pairs = 0
  for (let i = n - 1; i >= 0; i--) {
    pairs += storedBelow(untilNow[i])
    add(visits.get(guests[i])! - untilNow[i] + 1)
  }
  return pairs
}
