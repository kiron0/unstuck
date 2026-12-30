function solve(input: string) {
  const [[n], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 11) throw new Error("Too many places for this way")
  const paths = lines.slice(0, n - 1)
  return lines.slice(n).map(([, ...bears]) => {
    let fewest = Infinity
    for (let nets = 0; nets < 2 ** n; nets++) {
      const blocked = (place: number) => (nets >> (place - 1)) & 1
      if (bears.some(blocked)) continue
      const group = Array.from({ length: n + 1 }, (_, i) => i)
      for (let round = 0; round < n; round++) {
        for (const [a, b] of paths) if (!blocked(a) && !blocked(b)) group[a] = group[b] = Math.min(group[a], group[b])
      }
      if (new Set(bears.map((bear) => group[bear])).size < bears.length) continue
      fewest = Math.min(fewest, nets.toString(2).replaceAll("0", "").length)
    }
    return fewest === Infinity ? -1 : fewest
  }).join("\n")
}
