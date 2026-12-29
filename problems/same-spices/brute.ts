function solve(input: string) {
  const [[n], first, second, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 300) throw new Error("Too many spoons for this way")
  return questions
    .map(([x, y]) => {
      const [one, other] = [first.slice(0, x), second.slice(0, y)]
      const same = one.every((spice) => other.includes(spice)) && other.every((spice) => one.includes(spice))
      return same ? "Yes" : "No"
    })
    .join("\n")
}
