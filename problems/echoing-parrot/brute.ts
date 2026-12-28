function solve(input: string) {
  const heard = input.trim()
  for (let length = 1; ; length++) {
    if (heard.slice(0, length).repeat(heard.length).startsWith(heard)) return length
  }
}
