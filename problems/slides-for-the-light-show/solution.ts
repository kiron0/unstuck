function solve(input: string) {
  const [, slides, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  slides.sort((one, other) => one - other)
  const order = questions.map((_, i) => i).sort((one, other) => questions[one][1] - questions[other][1])
  const ways = new Int32Array(2 * (30 * slides.length + 2))
  let places = 2

  const add = (slide: number) => {
    let place = 1
    for (let digit = 29; digit >= 0; digit--) {
      const way = 2 * place + ((slide >> digit) & 1)
      if (!ways[way]) ways[way] = places++
      place = ways[way]
    }
  }

  const brightest = (slide: number) => {
    let place = 1
    let light = 0
    for (let digit = 29; digit >= 0; digit--) {
      const same = 2 * place + ((slide >> digit) & 1)
      if (ways[same ^ 1]) {
        light += 2 ** digit
        place = ways[same ^ 1]
      } else place = ways[same]
    }
    return light
  }

  const answers = new Int32Array(questions.length)
  let added = 0
  for (const i of order) {
    const [slide, limit] = questions[i]
    while (added < slides.length && slides[added] <= limit) add(slides[added++])
    answers[i] = added ? brightest(slide) : -1
  }
  return answers.join("\n")
}
