function solve(input: string) {
  const [[n], ...violins] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many violins for this way")
  violins.sort((one, other) => one[1] - other[1])
  const least = [0]
  for (const [time, due] of violins) {
    for (let count = least.length; count > 0; count--) {
      const total = least[count - 1] + time
      if (total <= due && total < (least[count] ?? Infinity)) least[count] = total
    }
  }
  return `${least.length - 1} ${least[least.length - 1]}`
}
