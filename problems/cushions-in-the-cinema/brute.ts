function solve(input: string) {
  const [first, ...rows] = input.trim().split("\n")
  const [, w] = first.split(" ").map(Number)
  const hall = rows.join("").split("")
  const empty = hall.flatMap((cushion, seat) => (cushion === "." ? [seat] : []))
  if (empty.length > 10) throw new Error("Too many empty seats for this way")
  let best = 0
  for (let choice = 0; choice < 1 << empty.length; choice++) {
    empty.forEach((seat, i) => {
      hall[seat] = (choice >> i) & 1 ? "B" : "W"
    })
    let tickets = 0
    hall.forEach((cushion, seat) => {
      if (seat % w && hall[seat - 1] !== cushion) tickets++
      if (seat >= w && hall[seat - w] !== cushion) tickets++
    })
    best = Math.max(best, tickets)
  }
  return best
}
