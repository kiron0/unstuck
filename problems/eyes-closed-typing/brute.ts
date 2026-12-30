function solve(input: string) {
  const keys = input.trim()
  if (keys.length > 5000) throw new Error("Too many keys for this way")
  let text = ""
  let place = 0
  for (const key of keys) {
    if (key === "<") place = Math.max(0, place - 1)
    else if (key === ">") place = Math.min(text.length, place + 1)
    else if (key === "[") place = 0
    else if (key === "]") place = text.length
    else if (key === "-") {
      if (!place) continue
      text = text.slice(0, place - 1) + text.slice(place)
      place--
    } else {
      text = text.slice(0, place) + key + text.slice(place)
      place++
    }
  }
  return `${text.slice(0, place)}|${text.slice(place)}`
}
