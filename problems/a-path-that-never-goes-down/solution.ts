function solve(input: string) {
  const [[n, q], heights, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const height = [0, ...heights]
  const sums = [0]
  for (const bricks of heights) sums.push(sums[sums.length - 1] + bricks)

  const beginningAt: number[][] = Array.from({ length: n + 1 }, () => [])
  questions.forEach(([start], question) => beginningAt[start].push(question))

  const answers = new Array<number>(q)
  const total = new Array<number>(n + 2).fill(0)
  const chain: number[] = []
  for (let place = n; place >= 1; place--) {
    while (chain.length > 0 && height[chain[chain.length - 1]] <= height[place]) chain.pop()
    const higher = chain.length > 0 ? chain[chain.length - 1] : n + 1
    total[place] = height[place] * (higher - place) + total[higher]
    chain.push(place)
    for (const question of beginningAt[place]) {
      const end = questions[question][1]
      let low = 0
      let high = chain.length - 1
      while (low < high) {
        const middle = (low + high) >> 1
        if (chain[middle] <= end) high = middle
        else low = middle + 1
      }
      const last = chain[low]
      const wanted = total[place] - total[last] + height[last] * (end - last + 1)
      answers[question] = wanted - (sums[end] - sums[place - 1])
    }
  }
  return answers.join("\n")
}
