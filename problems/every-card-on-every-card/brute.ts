function solve(input: string) {
  const [[n, m], first, second] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m > 3000000) throw new Error("Too many pairs for this way")
  let lamps = 0
  for (const a of first) for (const b of second) lamps ^= a & b
  return lamps
}
