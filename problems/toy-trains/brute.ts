function solve(input: string) {
  const [size, ...lines] = input.trim().split("\n")
  const [n, q] = size.split(" ").map(Number)
  if (n * q > 4000000) throw new Error("Too many cars for this way")
  let trains = Array.from({ length: n }, (_, i) => [i + 1])
  for (const line of lines) {
    const [kind, ...rest] = line.split(" ")
    const [a, b] = rest.map(Number)
    if (kind === "join") {
      const [first, second] = [trains.find((train) => train.includes(a))!, trains.find((train) => train.includes(b))!]
      trains = [...trains.filter((train) => train !== first && train !== second), [...first, ...second]]
    } else {
      const train = trains.find((one) => one.includes(a))!
      const place = train.indexOf(a)
      trains = [...trains.filter((one) => one !== train), train.slice(0, place), train.slice(place)]
    }
  }
  return trains
    .sort((one, other) => one[0] - other[0])
    .map((train) => train.join(" "))
    .join("\n")
}
