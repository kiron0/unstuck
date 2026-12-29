function shuffled(random: Random, list: number[]) {
  const copy = [...list]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function full(random: Random) {
  const digits = shuffled(random, [1, 2, 3, 4, 5, 6, 7, 8, 9])
  const lines = () => shuffled(random, [0, 1, 2]).flatMap((block) => shuffled(random, [0, 1, 2]).map((line) => 3 * block + line))
  const [rows, cols] = [lines(), lines()]
  return rows.flatMap((row) => cols.map((col) => String(digits[(3 * (row % 3) + Math.floor(row / 3) + col) % 9])))
}

function build(square: string[]) {
  return Array.from({ length: 9 }, (_, row) => square.slice(9 * row, 9 * row + 9).join("")).join("\n")
}

function holes(random: Random, square: string[], amount: number) {
  const places = shuffled(random, square.map((_, place) => place)).slice(0, amount)
  return square.map((sign, place) => (places.includes(place) ? "." : sign))
}

function small(random: Random) {
  const square = holes(random, full(random), random(0, 45))
  if (random(0, 5) === 0) square[random(0, 80)] = String(random(1, 9))
  return build(square)
}

function large() {
  return build([..."...6............49.6.328......9....4.2.....1...5..6...7..41.......5...9.......5.3"])
}

function edges(random: Random) {
  const square = full(random)
  return [
    build(square),
    build(square.map(() => ".")),
    build(square.map((_, place) => (place === 0 || place === 72 ? "5" : "."))),
    build(square.map((_, place) => (place === 0 || place === 10 ? "5" : "."))),
    build([..."12345678..........".padEnd(80, "."), "9"]),
    build([...".12.7..6.......5.7...6....8...3......8..51..99.4......4.....85.1..947......5....."]),
    build([..."6.2.5..395.......2...8......9..4..17.........3....6.2..6...39.....62.......7....4"]),
    build([..."1......5.....9....836..7.2...71..5....1.....94...2.......916...6.....74......2..."]),
    build(holes(random, square, 50)),
    build(holes(random, square, 58)),
    build(holes(random, square, 30)),
  ]
}
