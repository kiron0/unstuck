function solve(input: string) {
  const [numbers, train] = input.trim().split("\n")
  const [n, k] = numbers.split(" ").map(Number)
  if (n > 2000) throw new Error("The train is too long for this way")
  let rest = train
  let left = k
  let word = ""
  while (rest !== "") {
    const near = [...rest.slice(0, left + 1)]
    const place = near.indexOf([...near].sort()[0])
    word += rest[place]
    rest = rest.slice(0, place) + rest.slice(place + 1)
    left -= place
  }
  return word
}
