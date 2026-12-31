function solve(input: string) {
  const [[n], peaks] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 14) throw new Error("Too many peaks for this way")
  const ways = new Array<number>(n + 1).fill(0)
  for (let set = 1; set < 2 ** n; set++) {
    const chosen = peaks.filter((_, i) => (set >> i) & 1)
    if (chosen.every((peak, i) => i === 0 || chosen[i - 1] < peak)) ways[chosen.length]++
  }
  const longest = ways.findLastIndex(Boolean)
  return `${longest} ${ways[longest]}`
}
