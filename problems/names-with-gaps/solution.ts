function solve(input: string) {
  const [pattern, , ...names] = input.trim().split("\n")

  const start = [true]
  for (let j = 1; j <= pattern.length; j++) {
    start[j] = start[j - 1] && pattern[j - 1] === "*"
  }

  const fits = (name: string) => {
    let row = start
    for (const letter of name) {
      const next = [false]
      for (let j = 1; j <= pattern.length; j++) {
        const sign = pattern[j - 1]
        if (sign === "*") {
          next[j] = next[j - 1] || row[j]
        } else {
          next[j] = row[j - 1] && (sign === "?" || sign === letter)
        }
      }
      row = next
    }
    return row[pattern.length]
  }

  const places = names.flatMap((name, i) => (fits(name) ? [i + 1] : []))
  return places.length ? `${places.length}\n${places.join(" ")}` : 0
}
