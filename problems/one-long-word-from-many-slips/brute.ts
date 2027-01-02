function solve(input: string) {
  const [, ...slips] = input.trim().split("\n")
  if (slips.join("").length > 3000) throw new Error("Too many letters for this way")
  let word = ""
  for (const slip of slips) {
    let shared = slip.length
    while (!word.endsWith(slip.slice(0, shared))) shared--
    word += slip.slice(shared)
  }
  return word
}
