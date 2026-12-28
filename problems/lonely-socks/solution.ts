function solve(input: string) {
  const [n, q, ...data] = input.trim().split(/\s+/).map(Number)

  const older = new Int32Array(n + 1)
  const latest = new Map<number, number>()
  const before = new Int32Array(n + 1)
  for (let sock = 1; sock <= n; sock++) {
    before[sock] = latest.get(data[sock - 1]) ?? 0
    older[sock] = before[before[sock]]
    latest.set(data[sock - 1], sock)
  }

  const questions: number[][] = Array.from({ length: n + 1 }, () => [])
  for (let i = 0; i < q; i++) questions[data[n + 2 * i + 1]].push(i)

  const tree = new Int32Array(n + 1)
  const change = (at: number, by: number) => {
    for (; at <= n; at += at & -at) tree[at] += by
  }
  const upTo = (at: number) => {
    let sum = 0
    for (; at > 0; at -= at & -at) sum += tree[at]
    return sum
  }

  const answers = Array<number>(q)
  for (let sock = 1; sock <= n; sock++) {
    change(sock, 1)
    if (before[sock]) change(before[sock], -2)
    if (older[sock]) change(older[sock], 1)
    for (const i of questions[sock]) answers[i] = upTo(sock) - upTo(data[n + 2 * i] - 1)
  }

  return answers.join("\n")
}
