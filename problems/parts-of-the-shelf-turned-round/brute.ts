function solve(input: string) {
  const [[n, m], ...moves] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m > 1000000) throw new Error("Too many books for this way")
  let row = Array.from({ length: n }, (_, i) => i + 1)
  for (const [a, b] of moves) row = [...row.slice(0, a - 1), ...row.slice(a - 1, b).reverse(), ...row.slice(b)]
  return row.join(" ")
}
