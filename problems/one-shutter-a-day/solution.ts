function solve(input: string) {
  const [first, ...questions] = input.trim().split("\n")
  const [n] = first.split(" ").map(Number)

  const answers = questions.map((question) => {
    const [kind, what] = question.split(" ")
    if (kind === "1") {
      const day = Number(what)
      return (day ^ (day >> 1)).toString(2).padStart(n, "0")
    }

    const picture = parseInt(what, 2)
    let day = picture
    for (let shift = 1; shift < n; shift++) day ^= picture >> shift
    return day
  })

  return answers.join("\n")
}
