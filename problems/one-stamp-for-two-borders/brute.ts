function solve(input: string) {
  const [, first, second] = input.trim().split("\n")
  if (first.length + second.length > 5000) throw new Error("The borders are too long for this way")
  for (let length = first.length; length > 0; length--) {
    const stamp = first.slice(0, length)
    if ([first, second].every((border) => border.split(stamp).every((rest) => rest === ""))) return stamp
  }
  return "-"
}
