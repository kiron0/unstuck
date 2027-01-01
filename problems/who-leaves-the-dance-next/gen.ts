function build(questions: number[][]) {
  return [questions.length, ...questions.map((question) => question.join(" "))].join("\n")
}

function list(length: number, question: (i: number) => number[]) {
  return build(Array.from({ length }, (_, i) => question(i)))
}

function huge(random: Random) {
  return random(1, 999999) * 1000000000 + random(0, 999999999)
}

function small(random: Random) {
  const most = [6, 20, 100][random(0, 2)]
  return list(random(1, 8), () => {
    const n = random(1, most)
    return [n, random(1, n)]
  })
}

function large(random: Random) {
  return list(100000, () => {
    const n = huge(random)
    return [n, n - random(0, Math.min(n, 1000000000) - 1)]
  })
}

function edges(random: Random) {
  const q = 100000
  const top = 1000000000000000
  const all: number[][] = []
  for (let n = 1; n <= 60; n++) for (let k = 1; k <= n; k++) all.push([n, k])
  return [
    "1\n1 1",
    "2\n2 1\n2 2",
    "3\n3 1\n3 2\n3 3",
    `3\n${top} 1\n${top} ${top}\n${top} ${top - 1}`,
    `2\n${top - 1} ${top - 1}\n${top - 1} ${top / 2}`,
    build(all),
    list(q, (i) => [top - i, top - i]),
    list(q, (i) => [2 ** 49 - 1, 2 ** 49 - 1 - i]),
    list(q, (i) => [2 ** 49, 2 ** 49 - i]),
    list(q, (i) => [2 ** 48 + 1, 2 ** 48 + 1 - i]),
    list(q, (i) => [i + 1, i + 1]),
    list(40, () => {
      const n = random(1, 5000)
      return [n, random(1, n)]
    }),
  ]
}
