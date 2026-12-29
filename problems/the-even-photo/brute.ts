function solve(input: string) {
  const [[k], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const groups = lines.map(([, ...heights]) => heights)
  const all = groups.flat().sort((one, other) => one - other)
  if (all.length * all.length > 4000000) throw new Error("Too many dancers for this way")
  let [from, to] = [0, Infinity]
  for (const low of all) {
    let high = low
    for (const group of groups) high = Math.max(high, group.find((height) => height >= low) ?? Infinity)
    if (k && high - low < to - from) [from, to] = [low, high]
  }
  return `${from} ${to}`
}
