function solve(input: string) {
  const [[n, p, k], ...people] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n ** p > 40000) throw new Error("Too many ways for this way")
  let best = -Infinity
  function choose(actors: number[], points: number) {
    if (actors.length === p) {
      const helpers = people.filter((_, i) => !actors.includes(i)).map(([help]) => help)
      helpers.sort((a, b) => b - a)
      best = Math.max(best, points + helpers.slice(0, k).reduce((sum, help) => sum + help, 0))
      return
    }
    people.forEach((person, i) => {
      if (!actors.includes(i)) choose([...actors, i], points + person[actors.length + 1])
    })
  }
  choose([], 0)
  return best
}
