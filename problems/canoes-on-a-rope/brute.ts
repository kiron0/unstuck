function solve(input: string) {
  const [[n, k, first], behind] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many canoes for this way")
  const order = [first]
  while (behind[order[order.length - 1] - 1]) order.push(behind[order[order.length - 1] - 1])
  const turned = order.map((_, i) => {
    const group = Math.floor(i / k)
    return (group + 1) * k <= n ? order[2 * group * k + k - 1 - i] : order[i]
  })
  const answer = behind.map((_, i) => turned[turned.indexOf(i + 1) + 1] ?? 0)
  return `${turned[0]}\n${answer.join(" ")}`
}
