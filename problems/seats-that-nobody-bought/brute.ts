function solve(input: string) {
  const [, sold, guests] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (guests.length > 100 || Math.max(...guests) > 5000) throw new Error("Too many seats for this way")
  return guests
    .map((k) => {
      let seat = 0
      for (let free = 0; free < k; ) if (!sold.includes(++seat)) free++
      return seat
    })
    .join(" ")
}
