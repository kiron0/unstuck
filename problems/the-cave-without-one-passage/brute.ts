function solve(input: string) {
  const [[n, q], parents, questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 200000) throw new Error("Too many walks for this way")
  const answers = questions.map((blocked) => {
    let deepest = 0
    for (let hall = 1; hall <= n; hall++) {
      let depth = 0
      let place = hall
      while (place !== 1 && place !== blocked) {
        place = parents[place - 2]
        depth++
      }
      if (place !== blocked) deepest = Math.max(deepest, depth)
    }
    return deepest
  })
  return answers.join(" ")
}
