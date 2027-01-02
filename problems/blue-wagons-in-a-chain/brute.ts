function solve(input: string) {
  const [[n, , first], next, blue] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many wagons for this way")
  let train = ""
  for (let wagon = first; wagon !== 0; wagon = next[wagon - 1]) train += blue.includes(wagon) ? "b" : " "
  return train.split(" ").filter((group) => group !== "").length
}
