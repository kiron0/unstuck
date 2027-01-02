function solve(input: string) {
  const [[n, m], ...plates] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m > 10000000) throw new Error("Too many steps for this way")
  const back = new Array<number>(n).fill(0)
  const eaten = new Array<number>(n).fill(0)
  for (const [t, w, s] of plates) {
    const guest = back.findIndex((time) => time <= t)
    if (guest === -1) continue
    eaten[guest] += w
    back[guest] = t + s
  }
  return eaten.join("\n")
}
