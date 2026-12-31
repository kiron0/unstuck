function solve(input: string) {
  const [[n, ...firsts], ...beads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many beads for this way")
  const read = (bead: number): string => {
    let digits = ""
    for (let at = bead; at; at = beads[at - 1][1]) digits = beads[at - 1][0] + digits
    return digits
  }
  const sum = BigInt(read(firsts[0])) + BigInt(read(firsts[1]))
  return [...String(sum)].reverse().join(" ")
}
