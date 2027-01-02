function solve(input: string) {
  const [[n], list] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 8) throw new Error("Too many orders for this way")
  const people = list.map((_, i) => i)
  let best = 0

  function place(seats: number[]) {
    const size = seats.length
    const happy = (person: number, i: number) =>
      seats[(i + 1) % size] === list[person] - 1 || seats[(i + size - 1) % size] === list[person] - 1
    if (size > best && seats.every(happy)) best = size
    for (const person of people) {
      if (person > seats[0] && !seats.includes(person)) place([...seats, person])
    }
  }

  for (const first of people) place([first])
  return best
}
