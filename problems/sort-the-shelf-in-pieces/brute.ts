function solve(input: string) {
  const [[n], heights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1500) throw new Error("Too many places for this way")
  let blocks = 1
  for (let cut = 1; cut < n; cut++) {
    if (Math.max(...heights.slice(0, cut)) <= Math.min(...heights.slice(cut))) blocks++
  }
  return blocks
}
