function name(random: Random, longest: number) {
  const letters = Array.from({ length: random(1, longest) }, () => (random(1, 4) === 1 ? "." : String.fromCharCode(96 + random(1, 26)))).join("")
  return letters === "." || letters === ".." ? "a" + letters : letters
}

function report(random: Random, count: number, longest: number, back: number) {
  const steps = Array.from({ length: count }, () => {
    const kind = random(1, 100)
    if (kind <= back) return ".."
    if (kind <= back + 8) return "."
    if (kind <= back + 12) return ""
    if (kind <= back + 16) return "..."
    return name(random, longest)
  })
  return (random(0, 1) ? "/" : "") + steps.join("/") + (random(0, 1) ? "/" : "") || "/"
}

function cut(line: string) {
  return line.slice(0, 500000)
}

function small(random: Random) {
  return report(random, random(1, 12), 4, random(0, 50))
}

function large(random: Random) {
  return cut(report(random, 200000, 5, 35))
}

function edges(random: Random) {
  return [
    "/",
    "..",
    ".",
    "...",
    "/".repeat(500000),
    "a/".repeat(250000),
    "../".repeat(166666),
    "a/".repeat(187500) + "../".repeat(41666),
    "ab/../".repeat(83333),
    "a".repeat(500000),
    ".../".repeat(125000),
    report(random, 4000, 6, 45),
  ]
}
