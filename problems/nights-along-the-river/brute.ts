function solve(input: string) {
  const [first, places] = input.trim().split("\n")
  const [n, least, most] = first.split(" ").map(Number)
  if (n * (most - least + 1) > 20000000) throw new Error("Too many days for this way")
  const reached = new Set([0])
  for (const place of reached) {
    for (let day = least; day <= most; day++) {
      if (places[place + day] === ".") reached.add(place + day)
    }
  }
  return reached.size - 1
}
