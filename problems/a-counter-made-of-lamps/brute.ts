function solve(input: string) {
  const [a, b] = input.trim().split(" ").map(Number)
  if (b - a > 100000) throw new Error("Too many numbers for this way")
  let lamps = 0
  for (let number = a; number <= b; number++) lamps += number.toString(2).split("1").length - 1
  return lamps
}
