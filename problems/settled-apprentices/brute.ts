function solve(input: string) {
  const [[n], ...lists] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 6) throw new Error("Too many plans for this way")
  const [wishes, likes] = [lists.slice(0, n), lists.slice(n)]
  const all = Array.from({ length: n }, (_, i) => i + 1)
  const plans: number[][] = []
  const fill = (plan: number[]) => {
    if (plan.length === n) plans.push(plan)
    else for (const workshop of all) if (!plan.includes(workshop)) fill([...plan, workshop])
  }
  fill([])
  const settled = plans.filter((plan) =>
    all.every((apprentice) =>
      all.every((workshop) => {
        const mine = wishes[apprentice - 1]
        const theirs = likes[workshop - 1]
        const holder = plan.indexOf(workshop) + 1
        return mine.indexOf(workshop) >= mine.indexOf(plan[apprentice - 1]) || theirs.indexOf(apprentice) >= theirs.indexOf(holder)
      }),
    ),
  )
  const rank = (plan: number[]) => plan.map((workshop, i) => wishes[i].indexOf(workshop))
  const best = settled.find((plan) => settled.every((other) => rank(other).every((place, i) => rank(plan)[i] <= place)))
  return best!.join(" ")
}
