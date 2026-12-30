function solve(input: string) {
  const [[n], posts] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 300) throw new Error("Too many posts for this way")
  const walks: number[][] = []
  for (let first = 0; first < n; first++) {
    for (let second = first + 1; second < n; second++) {
      const step = posts[second] - posts[first]
      let last = posts[second]
      let count = 2
      for (const post of posts.slice(second + 1)) {
        if (post - last !== step) continue
        last = post
        count++
      }
      walks.push([count, step])
    }
  }
  return walks.sort(([a, x], [b, y]) => b - a || x - y)[0].join(" ")
}
