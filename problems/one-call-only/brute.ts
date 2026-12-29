function solve(input: string) {
  const callers = input.trim().split("\n")[1].split(" ")
  if (callers.length > 1500) throw new Error("Too many calls for this way")
  return callers
    .map((_, i) => {
      const list = callers.slice(0, i + 1)
      return list.find((caller) => list.indexOf(caller) === list.lastIndexOf(caller)) ?? 0
    })
    .join("\n")
}
