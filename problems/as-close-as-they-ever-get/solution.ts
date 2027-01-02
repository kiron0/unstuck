function solve(input: string) {
  const [[n], places, speeds] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const rank = new Map<number, number>()
  for (const speed of Float64Array.from(speeds).sort()) if (!rank.has(speed)) rank.set(speed, rank.size + 1)
  const counts = new Float64Array(n + 1)
  const sums = new Float64Array(n + 1)

  function add(position: number, place: number) {
    for (let i = position; i <= n; i += i & -i) {
      counts[i]++
      sums[i] += place
    }
  }

  let total = 0n
  const order = new Uint32Array(n).map((_, duck) => duck).sort((a, b) => places[a] - places[b])
  for (const duck of order) {
    const speed = speeds[duck]
    const slowEnough = rank.get(speed)!
    let count = 0
    let sum = 0
    for (let i = slowEnough; i > 0; i -= i & -i) {
      count += counts[i]
      sum += sums[i]
    }
    total += BigInt(count * places[duck] - sum)
    add(rank.get(speed)!, places[duck])
  }
  return total
}
