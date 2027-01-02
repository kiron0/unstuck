function solve(input: string) {
  const [, ...names] = input.trim().split("\n")
  if (names.reduce((product, name) => product * name.length, 1) > 100000) throw new Error("Too many choices for this way")
  let best = Infinity
  function choose(i: number, labels: string[], letters: number) {
    if (i === names.length) {
      best = Math.min(best, letters)
      return
    }
    for (let length = 1; length <= names[i].length; length++) {
      const label = names[i].slice(0, length)
      if (!labels.includes(label)) choose(i + 1, [...labels, label], letters + length)
    }
  }
  choose(0, [], 0)
  return best
}
