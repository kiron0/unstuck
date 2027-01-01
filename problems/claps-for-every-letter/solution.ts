function solve(input: string) {
  const [, ...names] = input.trim().split("\n")
  const letters = names.reduce((sum, name) => sum + name.length, 0)
  const next = new Int32Array(26 * (letters + 1))
  const count = new Int32Array(letters + 1)
  let places = 1

  function insert(name: string) {
    let place = 0
    for (let i = 0; i < name.length; i++) {
      const way = 26 * place + name.charCodeAt(i) - 97
      if (next[way] === 0) next[way] = places++
      place = next[way]
      count[place]++
    }
  }

  function read(name: string) {
    let place = 0
    let claps = 0
    for (let i = 0; i < name.length; i++) {
      place = next[26 * place + name.charCodeAt(i) - 97]
      claps += count[place]
    }
    return claps
  }

  for (const name of names) insert(name)

  return names.map(read).join("\n")
}
