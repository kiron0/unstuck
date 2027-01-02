function solve(input: string) {
  const text = input.trim()
  let extraOpen = 0
  let extraClosed = 0
  for (const letter of text) {
    if (letter === "(") extraOpen++
    else if (letter === ")" && extraOpen > 0) extraOpen--
    else if (letter === ")") extraClosed++
  }

  const results: string[] = []
  function search(place: number, kept: string, open: number, openToGo: number, closedToGo: number, keptBefore: boolean) {
    if (place === text.length) {
      if (openToGo === 0 && closedToGo === 0) results.push(kept)
      return
    }
    const letter = text[place]
    if (letter !== "(" && letter !== ")") {
      search(place + 1, kept + letter, open, openToGo, closedToGo, true)
      return
    }
    const mayRemove = !(keptBefore && text[place - 1] === letter)
    if (letter === "(") {
      if (mayRemove && openToGo > 0) search(place + 1, kept, open, openToGo - 1, closedToGo, false)
      search(place + 1, kept + letter, open + 1, openToGo, closedToGo, true)
    } else {
      if (mayRemove && closedToGo > 0) search(place + 1, kept, open, openToGo, closedToGo - 1, false)
      if (open > 0) search(place + 1, kept + letter, open - 1, openToGo, closedToGo, true)
    }
  }

  search(0, "", 0, extraOpen, extraClosed, true)
  return [results.length, ...results.sort()].join("\n")
}
