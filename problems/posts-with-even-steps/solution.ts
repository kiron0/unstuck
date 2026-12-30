function solve(input: string) {
  const [, posts] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const walks = new Int32Array(3000)
  let most = 1
  let change = 0

  for (let step = -999; step < 1000; step++) {
    walks.fill(0)
    for (const post of posts) {
      const walk = walks[post - step + 1000] + 1
      walks[post + 1000] = walk
      if (walk > most) {
        most = walk
        change = step
      }
    }
  }

  return `${most} ${change}`
}
