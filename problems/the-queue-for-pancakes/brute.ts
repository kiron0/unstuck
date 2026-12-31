function solve(input: string) {
  const [[n, k], wishes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (wishes.reduce((sum, wish) => sum + wish, 0) > 3000000) throw new Error("Too many pancakes for this way")
  const queue = Array.from({ length: n }, (_, i) => i)
  for (let minute = 1; ; minute++) {
    const person = queue[minute - 1]
    wishes[person]--
    if (wishes[person] > 0) queue.push(person)
    else if (person === k - 1) return String(minute)
  }
}
