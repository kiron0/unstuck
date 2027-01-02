function solve(input: string) {
  const text = input.trim()
  const places = [...text].flatMap((letter, i) => (letter === "(" || letter === ")" ? [i] : []))
  if (places.length > 12) throw new Error("Too many sets for this way")
  const good = (note: string) => {
    let rest = note.replace(/[a-z]/g, "")
    while (rest.includes("()")) rest = rest.replace("()", "")
    return rest === ""
  }
  let fewest = Infinity
  let results = new Set<string>()
  for (let choice = 0; choice < 2 ** places.length; choice++) {
    const removed = new Set(places.filter((_, i) => (choice >> i) & 1))
    if (removed.size > fewest) continue
    const note = [...text].filter((_, i) => !removed.has(i)).join("")
    if (!good(note)) continue
    if (removed.size < fewest) results = new Set()
    fewest = removed.size
    results.add(note)
  }
  return [results.size, ...[...results].sort()].join("\n")
}
