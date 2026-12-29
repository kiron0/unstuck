function solve(input: string) {
  const [[n], ...lists] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const places = lists.slice(n).map((list) => {
    const table = Array<number>(n + 1).fill(0)
    list.forEach((apprentice, place) => {
      table[apprentice] = place
    })
    return table
  })

  const taken = Array<number>(n + 1).fill(0)
  const asked = Array<number>(n + 1).fill(0)
  const free = Array.from({ length: n }, (_, i) => i + 1)
  while (free.length) {
    const apprentice = free.pop()!
    const workshop = lists[apprentice - 1][asked[apprentice]++]
    const other = taken[workshop]
    const table = places[workshop - 1]
    if (other && table[other] < table[apprentice]) {
      free.push(apprentice)
    } else {
      taken[workshop] = apprentice
      if (other) free.push(other)
    }
  }

  return lists.slice(0, n).map((list, i) => list[asked[i + 1] - 1]).join(" ")
}
