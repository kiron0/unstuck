function solve(input: string) {
  const [[n, m], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const roads = lines.slice(0, m).sort((one, other) => other[2] - one[2])
  const trucks = lines.slice(m).map(([town, height], place) => ({ town, height, place }))
  trucks.sort((one, other) => other.height - one.height)

  const above = Array.from({ length: n + 1 }, (_, town) => town)
  const size = Array<number>(n + 1).fill(1)
  const top = (town: number) => {
    while (above[town] !== town) {
      above[town] = above[above[town]]
      town = above[town]
    }
    return town
  }

  const answers = Array<number>(trucks.length).fill(0)
  let next = 0
  for (const { town, height, place } of trucks) {
    while (next < m && roads[next][2] >= height) {
      let [one, other] = [top(roads[next][0]), top(roads[next][1])]
      if (size[one] < size[other]) [one, other] = [other, one]
      if (one !== other) {
        above[other] = one
        size[one] += size[other]
      }
      next++
    }
    answers[place] = size[top(town)]
  }

  return answers.join("\n")
}
