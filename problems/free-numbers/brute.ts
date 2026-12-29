function solve(input: string) {
  const [n, k, ...list] = input.trim().split(/\s+/).map(Number)
  if (n * (n + k) > 5000000) throw new Error("Too many members for this way")
  const answers: number[] = []
  while (answers.length < k) {
    let number = 1
    while (list.includes(number)) number++
    list.push(number)
    answers.push(number)
    if (answers.length > 300) throw new Error("Too many new members for this way")
  }
  return answers.join(" ")
}
