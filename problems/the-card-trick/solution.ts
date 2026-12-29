function solve(input: string) {
  const [n, k] = input.trim().split(" ").map(Number)

  const places = Array.from({ length: n }, (_, i) => i)
  const pile = Array<number>(n).fill(0)
  let front = 0
  for (let card = 1; card <= n; card++) {
    pile[places[front++]] = card
    const left = n - card
    const moves = left ? k % left : 0
    for (let i = 0; i < moves; i++) places.push(places[front++])
  }

  return pile.join(" ")
}
