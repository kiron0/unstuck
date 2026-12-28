function solve(input: string) {
  const [[, , k], trains, hotels] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const trips = trains.flatMap((train) => hotels.map((hotel) => train + hotel))
  return trips.sort((one, other) => one - other)[k - 1]
}
