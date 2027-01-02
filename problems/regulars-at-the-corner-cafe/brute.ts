function solve(input: string) {
  const [[n], guests] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1000) throw new Error("Too many pairs for this way")
  const first = guests.map((guest, i) => guests.slice(0, i + 1).filter((other) => other === guest).length)
  const second = guests.map((guest, i) => guests.slice(i).filter((other) => other === guest).length)
  let pairs = 0
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) if (first[i] > second[j]) pairs++
  }
  return pairs
}
