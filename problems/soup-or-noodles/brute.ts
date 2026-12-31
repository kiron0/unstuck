function solve(input: string) {
  const [n, people, plates] = input.trim().split("\n")
  if (Number(n) > 2000) throw new Error("The queue is too long for this way")
  const queue = [...people]
  const row = [...plates]
  let refused = 0
  while (queue.length > 0 && refused < queue.length) {
    const person = queue.shift()!
    if (person === row[0]) {
      row.shift()
      refused = 0
    } else {
      queue.push(person)
      refused++
    }
  }
  return String(queue.length)
}
