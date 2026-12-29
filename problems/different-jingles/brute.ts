function solve(input: string) {
  const [melody, limit] = input.trim().split("\n")
  if (melody.length > 400) throw new Error("Too many notes for this way")
  const seen = new Set<string>()
  for (let start = 0; start < melody.length; start++) {
    for (let end = start + Number(limit); end <= melody.length; end++) seen.add(melody.slice(start, end))
  }
  return seen.size
}
