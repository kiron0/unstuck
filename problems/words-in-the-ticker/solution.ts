function solve(input: string) {
  const [line, , ...words] = input.trim().split("\n")
  const places: number[][] = Array.from({ length: 26 }, () => [])
  const letterOf = (text: string, i: number) => text.charCodeAt(i) - 97
  for (let i = 0; i < line.length; i++) places[letterOf(line, i)].push(i + 1)

  const complete = (word: string) => {
    let place = 0
    for (let i = 0; i < word.length; i++) {
      const list = places[letterOf(word, i)]
      let low = 0
      let high = list.length
      while (low < high) {
        const middle = (low + high) >> 1
        if (list[middle] <= place) low = middle + 1
        else high = middle
      }
      if (low === list.length) return 0
      place = list[low]
    }
    return place
  }

  return words.map(complete).join("\n")
}
