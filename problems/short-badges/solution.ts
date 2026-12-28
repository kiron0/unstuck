function solve(input: string) {
  const [, ...names] = input.trim().split(/\s+/)
  const letters = names.reduce((sum, name) => sum + name.length, 0)

  const step = new Int32Array(26 * (letters + 1))
  const guests = new Int32Array(letters + 1)
  let points = 0
  for (const name of names) {
    let at = 0
    for (let i = 0; i < name.length; i++) {
      const way = 26 * at + name.charCodeAt(i) - 97
      if (!step[way]) step[way] = ++points
      at = step[way]
      guests[at]++
    }
  }

  const badges = names.map((name) => {
    let length = name.length
    let at = 0
    for (let i = 0; i < name.length; i++) {
      at = step[26 * at + name.charCodeAt(i) - 97]
      if (guests[at] > 1) continue
      length = i + 1
      break
    }
    return name.slice(0, length)
  })

  return badges.join("\n")
}
