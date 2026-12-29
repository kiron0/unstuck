function solve(input: string) {
  const [word, diary] = input.trim().split("\n")
  const size = word.length
  const places = diary.length - size + 1

  const left = common(`${word}#${diary}`)
  const right = common(`${turned(word)}#${turned(diary)}`)

  let exact = 0
  let smudged = 0
  for (let place = 0; place < places; place++) {
    const before = left[size + 1 + place]
    const after = right[size + places - place]
    if (before === size) exact++
    else if (before + after === size - 1) smudged++
  }

  return `${exact} ${smudged}`
}

function common(text: string) {
  const fit = new Int32Array(text.length)
  let start = 0
  let end = 0
  for (let i = 1; i < text.length; i++) {
    let length = i < end ? Math.min(fit[i - start], end - i) : 0
    while (i + length < text.length && text[length] === text[i + length]) length++
    fit[i] = length
    if (i + length > end) {
      start = i
      end = i + length
    }
  }
  return fit
}

function turned(text: string) {
  return [...text].reverse().join("")
}
