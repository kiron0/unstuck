function solve(input: string) {
  const [first, ...questions] = input.trim().split("\n")
  const [n] = first.split(" ").map(Number)
  if (n <= 12) {
    let plan = ["0", "1"]
    for (let i = 1; i < n; i++) plan = [...plan.map((p) => `0${p}`), ...[...plan].reverse().map((p) => `1${p}`)]
    const days = new Map(plan.map((p, day) => [p, day]))
    return questions.map((question) => (question[0] === "1" ? plan[Number(question.slice(2))] : days.get(question.slice(2)))).join("\n")
  }
  if (questions.length > 5000) throw new Error("Too many questions for this way")
  const pattern = (windows: number, day: number): string => {
    if (!windows) return ""
    const half = 2 ** (windows - 1)
    return day < half ? `0${pattern(windows - 1, day)}` : `1${pattern(windows - 1, 2 * half - 1 - day)}`
  }
  const find = (p: string): number => {
    if (!p) return 0
    const inner = find(p.slice(1))
    return p[0] === "0" ? inner : 2 ** p.length - 1 - inner
  }
  return questions.map((question) => (question[0] === "1" ? pattern(n, Number(question.slice(2))) : find(question.slice(2)))).join("\n")
}
