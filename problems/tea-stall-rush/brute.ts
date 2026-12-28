function solve(input: string) {
  const [[n, minutes], ...stays] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let best = 0
  let when = 1
  for (let t = 1; t <= minutes; t++) {
    const guests = stays.filter(([l, r]) => l <= t && t <= r).length
    if (guests > best) {
      best = guests
      when = t
    }
  }
  return `${when} ${best}`
}
