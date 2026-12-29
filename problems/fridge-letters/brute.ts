function solve(input: string) {
  const [word, k] = input.trim().split("\n")
  if (word.length > 7) throw new Error("Too many letters for this way")
  const words = new Set<string>()
  const add = (start: string, rest: string) => {
    if (!rest) words.add(start)
    for (let i = 0; i < rest.length; i++) add(start + rest[i], rest.slice(0, i) + rest.slice(i + 1))
  }
  add("", word)
  const list = [...words].sort()
  return `${list.indexOf(word) + 1}\n${list[Number(k) - 1]}`
}
