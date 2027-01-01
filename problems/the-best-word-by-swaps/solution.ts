function solve(input: string) {
  const [, word, ...levers] = input.trim().split("\n")
  const parent = Array.from(word, (_, i) => i)

  function find(place: number) {
    while (parent[place] !== place) {
      parent[place] = parent[parent[place]]
      place = parent[place]
    }
    return place
  }

  for (const lever of levers) {
    const [a, b] = lever.split(" ").map(Number)
    parent[find(a - 1)] = find(b - 1)
  }

  const letters: string[][] = Array.from(word, () => [])
  const groups: number[] = []
  for (let i = 0; i < word.length; i++) {
    const group = find(i)
    groups.push(group)
    letters[group].push(word[i])
  }
  for (const list of letters) list.sort().reverse()

  return groups.map((group) => letters[group].pop()).join("")
}
