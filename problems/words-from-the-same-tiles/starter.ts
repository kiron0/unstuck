function solve(input: string) {
  const [, ...words] = input.trim().split("\n")

  return `${words.length} 1 ${words[0]}`
}
