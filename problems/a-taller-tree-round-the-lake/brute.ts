function solve(input: string) {
  const [[n], trees] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many trees for this way")
  return trees
    .map((tree, i) => {
      for (let far = 1; far < n; far++) if (trees[(i + far) % n] > tree) return far
      return -1
    })
    .join(" ")
}
