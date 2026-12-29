function solve(input: string) {
  const [n, k, ...list] = input.trim().split(/\s+/).map(Number)

  const last = n + k
  const taken = Array<boolean>(last + 1).fill(false)
  for (const number of list) {
    if (number >= 1 && number <= last) taken[number] = true
  }

  const answers: number[] = []
  for (let number = 1; number <= last && answers.length < k; number++) {
    if (!taken[number]) answers.push(number)
  }

  return answers.join(" ")
}
