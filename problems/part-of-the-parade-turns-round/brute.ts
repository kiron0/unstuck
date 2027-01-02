function solve(input: string) {
  const [[n, a, b, first], follower] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const order: number[] = []
  for (let elephant = first; elephant !== 0; elephant = follower[elephant - 1]) order.push(elephant)
  const turned = [...order.slice(0, a - 1), ...order.slice(a - 1, b).reverse(), ...order.slice(b)]
  const links = new Array<number>(n).fill(0)
  turned.forEach((elephant, i) => (links[elephant - 1] = turned[i + 1] ?? 0))
  return `${turned[0]}\n${links.join(" ")}`
}
