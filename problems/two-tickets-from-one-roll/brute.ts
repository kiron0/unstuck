function solve(input: string) {
  const [, ...rolls] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  return rolls
    .map(([low, high]) => {
      if (high > 1000000000 || high - low > 2000) throw new Error("Too many pairs for this way")
      let best = 0
      for (let a = low; a <= high; a++) for (let b = a; b <= high; b++) best = Math.max(best, a ^ b)
      return best
    })
    .join("\n")
}
