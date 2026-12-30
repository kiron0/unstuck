function solve(input: string) {
  const [[n], gold, front = []] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 14) throw new Error("Too many rooms for this way")
  const most = new Array<number>(n + 1).fill(0)
  for (let set = 1; set < 2 ** n; set++) {
    const open = gold.map((_, i) => Boolean((set >> i) & 1))
    if (!open.every((is, i) => !is || i === 0 || open[front[i - 1] - 1])) continue
    const count = open.filter(Boolean).length
    const sum = gold.reduce((all, amount, i) => all + (open[i] ? amount : 0), 0)
    most[count] = Math.max(most[count], sum)
  }
  return most.slice(1).join(" ")
}
