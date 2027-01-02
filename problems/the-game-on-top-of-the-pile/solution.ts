function solve(input: string) {
  const [[n, q], games] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const tree = new Int32Array(n + q + 1)

  function add(position: number, amount: number) {
    for (let i = position; i <= n + q; i += i & -i) tree[i] += amount
  }

  function usedUpTo(position: number) {
    let sum = 0
    for (let i = position; i > 0; i -= i & -i) sum += tree[i]
    return sum
  }

  const place = Array.from({ length: n + 1 }, (_, game) => q + game)
  for (let game = 1; game <= n; game++) add(place[game], 1)
  return games
    .map((game, round) => {
      const above = usedUpTo(place[game] - 1)
      add(place[game], -1)
      place[game] = q - round
      add(place[game], 1)
      return above
    })
    .join(" ")
}
