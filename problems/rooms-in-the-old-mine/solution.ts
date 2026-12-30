function solve(input: string) {
  const [[n], gold, front = []] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const most = gold.map((amount) => [0, amount])

  for (let room = n - 1; room > 0; room--) {
    const branch = most[room]
    const list = most[front[room - 1] - 1]
    const size = list.length - 1
    for (let j = 1; j < branch.length; j++) list.push(0)
    for (let i = size; i > 0; i--) {
      for (let j = 1; j < branch.length; j++) list[i + j] = Math.max(list[i + j], list[i] + branch[j])
    }
    most[room] = []
  }

  return most[0].slice(1).join(" ")
}
