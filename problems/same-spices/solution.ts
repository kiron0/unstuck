function solve(input: string) {
  const [n, q, ...data] = input.trim().split(/\s+/).map(Number)

  const marks = new Map<number, number>()
  const sums = (from: number) => {
    const used = new Set<number>()
    const list = [0]
    let sum = 0
    for (let i = from; i < from + n; i++) {
      const spice = data[i]
      if (!marks.has(spice)) marks.set(spice, Math.floor(Math.random() * 2 ** 35))
      if (!used.has(spice)) sum += marks.get(spice)!
      used.add(spice)
      list.push(sum)
    }
    return list
  }

  const first = sums(0)
  const second = sums(n)
  const answers: string[] = []
  for (let i = 2 * n; i < 2 * n + 2 * q; i += 2) {
    answers.push(first[data[i]] === second[data[i + 1]] ? "Yes" : "No")
  }

  return answers.join("\n")
}
