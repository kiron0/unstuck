function solve(input: string) {
  const [[n], friends, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  return questions
    .map(([x, k]) => {
      const path = [x]
      while (path.length <= k) {
        const next = friends[path[path.length - 1] - 1]
        const start = path.indexOf(next)
        if (start >= 0) return path[start + ((k - start) % (path.length - start))]
        path.push(next)
        if (path.length > n) break
      }
      return path[k]
    })
    .join("\n")
}
