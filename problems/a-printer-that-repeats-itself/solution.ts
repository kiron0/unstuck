function solve(input: string) {
  const [code, , line] = input.trim().split("\n")
  const places = line.split(" ").map(Number)
  const last = Math.max(...places)

  const lengths: number[] = []
  let length = 0
  for (const sign of code) {
    length = sign >= "a" ? length + 1 : length * Number(sign)
    lengths.push(length)
    if (length >= last) break
  }

  const letterAt = (place: number) => {
    let i = lengths.length - 1
    while (code[i] < "a" || lengths[i] !== place) {
      if (i === 0) return "?"
      if (code[i] < "a") {
        place = ((place - 1) % lengths[i - 1]) + 1
      }
      i--
    }
    return code[i]
  }

  return places.map(letterAt).join("")
}
