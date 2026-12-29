function solve(input: string) {
  const [, ...recipes] = input.trim().split("\n")
  if (recipes.length > 2000) throw new Error("Too many recipes for this way")
  let pairs = 0
  recipes.forEach((one, i) => {
    for (const other of recipes.slice(0, i)) if (![...one].some((digit, j) => digit === "1" && other[j] === "1")) pairs++
  })
  return pairs
}
