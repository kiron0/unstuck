function solve(input: string) {
  const [[n], places] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many friends for this way")
  return places.map((host) => places.reduce((sum, place) => sum + Math.abs(place - host), 0)).join(" ")
}
