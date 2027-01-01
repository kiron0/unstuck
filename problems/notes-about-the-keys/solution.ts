function solve(input: string) {
  const [[n], ...notes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const boss = Array.from({ length: n + 1 }, (_, key) => key)

  function find(key: number) {
    while (boss[key] !== key) {
      boss[key] = boss[boss[key]]
      key = boss[key]
    }
    return key
  }

  for (const [kind, a, b] of notes) {
    if (kind === 1) boss[find(a)] = find(b)
  }

  let wrong = 0
  for (const [kind, a, b] of notes) {
    if (kind === 2 && find(a) === find(b)) wrong++
  }

  return String(wrong)
}
