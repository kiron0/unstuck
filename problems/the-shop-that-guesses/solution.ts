type Place = { next: Map<string, Place>; top: string[] }

function solve(input: string) {
  const lines = input.trim().split("\n")
  const n = parseInt(lines[0])
  const things = lines.slice(1, n + 1).map((line) => {
    const [name, sold] = line.split(" ")
    return { name, sold: Number(sold) }
  })
  things.sort((one, other) => other.sold - one.sold || (one.name < other.name ? -1 : 1))

  const root: Place = { next: new Map(), top: [] }
  for (const { name } of things) {
    let place = root
    for (const letter of name) {
      if (!place.next.has(letter)) place.next.set(letter, { next: new Map(), top: [] })
      place = place.next.get(letter)!
      if (place.top.length < 3) place.top.push(name)
    }
  }

  const guess = (text: string) => {
    let place: Place | undefined = root
    for (const letter of text) place = place?.next.get(letter)
    return place?.top.join(" ") ?? "-"
  }

  return lines.slice(n + 1).map(guess).join("\n")
}
