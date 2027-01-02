function solve(input: string) {
  const [first, word] = input.trim().split("\n")
  const k = Number(first)
  const letters = [...word].map((letter) => letter.charCodeAt(0) - 97)
  const pairs = Array.from({ length: k }, () => new Array<number>(k).fill(0))
  for (let i = 1; i < letters.length; i++) {
    pairs[letters[i - 1]][letters[i]]++
    pairs[letters[i]][letters[i - 1]]++
  }

  const price = new Array<number>(1 << k).fill(0)
  const way = new Array<number>(1 << k).fill(0)
  for (let set = 1; set < 1 << k; set++) {
    const letter = 31 - Math.clz32(set)
    price[set] = price[set ^ (1 << letter)]
    let best = Infinity
    for (let other = 0; other < k; other++) {
      const inside = (set >> other) & 1
      const steps = letter === other ? 0 : pairs[letter][other]
      price[set] += inside ? -steps : steps
      if (inside) best = Math.min(best, way[set ^ (1 << other)])
    }
    way[set] = best + price[set]
  }
  return way[way.length - 1]
}
