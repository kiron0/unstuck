function solve(input: string) {
  const [, ...names] = input.trim().split("\n")
  return names
    .map((name) => {
      for (let length = 1; length < name.length; length++) {
        const badge = name.slice(0, length)
        if (names.every((other) => other === name || !other.startsWith(badge))) return badge
      }
      return name
    })
    .join("\n")
}
