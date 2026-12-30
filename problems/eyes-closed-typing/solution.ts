function solve(input: string) {
  const letters = [""]
  const before = [0]
  const after = [0]
  let cursor = 0

  for (const key of input.trim()) {
    if (key === "<") cursor = cursor && before[cursor]
    else if (key === ">") cursor = after[cursor] || cursor
    else if (key === "[") cursor = 0
    else if (key === "]") cursor = before[0]
    else if (key === "-") {
      if (!cursor) continue
      after[before[cursor]] = after[cursor]
      before[after[cursor]] = before[cursor]
      cursor = before[cursor]
    } else {
      const letter = letters.push(key) - 1
      before[letter] = cursor
      after[letter] = after[cursor]
      before[after[letter]] = letter
      after[cursor] = letter
      cursor = letter
    }
  }

  letters[cursor] += "|"
  const text = [letters[0]]
  for (let i = after[0]; i; i = after[i]) text.push(letters[i])
  return text.join("")
}
