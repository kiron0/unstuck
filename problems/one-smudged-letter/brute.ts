function solve(input: string) {
  const [word, diary] = input.trim().split("\n")
  if (word.length * diary.length > 3000000) throw new Error("Too many letters for this way")
  const wrong = Array.from({ length: diary.length - word.length + 1 }, (_, place) =>
    [...word].reduce((sum, letter, i) => sum + Number(letter !== diary[place + i]), 0),
  )
  return `${wrong.filter((amount) => amount === 0).length} ${wrong.filter((amount) => amount === 1).length}`
}
