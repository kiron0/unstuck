function solve(input: string) {
  const beads = input.trim()
  const pieces: string[] = []
  const ways: string[] = []

  const cut = (start: number) => {
    if (start === beads.length) {
      ways.push(pieces.join(" "))
      return
    }
    for (let end = start + 1; end <= beads.length; end++) {
      const piece = beads.slice(start, end)
      if (piece !== [...piece].reverse().join("")) continue
      pieces.push(piece)
      cut(end)
      pieces.pop()
    }
  }

  cut(0)
  return [ways.length, ...ways].join("\n")
}
