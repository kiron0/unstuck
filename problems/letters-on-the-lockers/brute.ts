function solve(input: string) {
  const [, ...lockers] = input.trim().split("\n")
  const names = [""]
  for (let i = 0; names.length <= 20000; i++) {
    for (let letter = 97; letter < 123; letter++) names.push(names[i] + String.fromCharCode(letter))
  }
  const places = new Map(names.map((name, i) => [name, i]))
  return lockers
    .map((locker) => {
      const answer = names[Number(locker)] ?? places.get(locker)
      if (answer === undefined) throw new Error("The locker is too far away for this way")
      return answer
    })
    .join("\n")
}
