function solve(input: string) {
  const [limit, line] = input.trim().split("\n")
  if (limit.length > 5) throw new Error("Too many tickets for this way")
  let wins = 0
  for (let ticket = 1; ticket <= Number(limit); ticket++) {
    const sum = [...String(ticket)].reduce((total, digit) => total + Number(digit), 0)
    if (sum % Number(line) === 0) wins++
  }
  return String(wins)
}
