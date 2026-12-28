function solve(input: string) {
  const [, socks, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  return questions
    .map(([a, b]) => {
      const part = socks.slice(a - 1, b)
      return part.filter((sock) => part.indexOf(sock) === part.lastIndexOf(sock)).length
    })
    .join("\n")
}
