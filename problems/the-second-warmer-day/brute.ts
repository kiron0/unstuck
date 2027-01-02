function solve(input: string) {
  const [[n], days] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many days for this way")
  return days
    .map((warmth, day) => {
      const warmer = days.flatMap((other, i) => (i > day && other > warmth ? [i] : []))
      return warmer.length > 1 ? warmer[1] - day : 0
    })
    .join(" ")
}
