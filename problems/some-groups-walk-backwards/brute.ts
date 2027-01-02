function solve(input: string) {
  const [[n, first], behind] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const line: number[] = []
  for (let person = first; person !== 0; person = behind[person - 1]) line.push(person)
  const order: number[] = []
  for (let size = 1; order.length < n; size++) {
    const group = line.slice(order.length, order.length + size)
    order.push(...(group.length % 2 === 0 ? group.reverse() : group))
  }
  const answer = new Array<number>(n).fill(0)
  order.forEach((person, i) => (answer[person - 1] = order[i + 1] ?? 0))
  return answer.join(" ")
}
