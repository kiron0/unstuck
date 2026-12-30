function solve(input: string) {
  const [, shelf, ...planks] = input.trim().split(/\s+/).map(Number)
  planks.sort((one, other) => one - other)

  const lists: string[] = []
  const list: number[] = []
  const search = (from: number, missing: number) => {
    if (!missing) lists.push(list.join(" "))
    for (let i = from; i < planks.length && planks[i] <= missing; i++) {
      if (i > from && planks[i] === planks[i - 1]) continue
      list.push(planks[i])
      search(i + 1, missing - planks[i])
      list.pop()
    }
  }
  search(0, shelf)

  return lists.length ? lists.join("\n") : "none"
}
