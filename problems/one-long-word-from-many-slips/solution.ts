function solve(input: string) {
  const [, ...slips] = input.trim().split("\n")
  const word: string[] = []
  for (const slip of slips) {
    const end = word.slice(-slip.length).join("")
    const text = `${slip}#${end}`
    const border = new Int32Array(text.length)
    for (let i = 1; i < text.length; i++) {
      let length = border[i - 1]
      while (length > 0 && text[i] !== text[length]) length = border[length - 1]
      border[i] = text[i] === text[length] ? length + 1 : 0
    }
    for (let i = border[text.length - 1]; i < slip.length; i++) word.push(slip[i])
  }
  return word.join("")
}
