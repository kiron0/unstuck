function countBelow(list: number[], value: number) {
  let low = 0
  let high = list.length
  while (low < high) {
    const middle = (low + high) >> 1
    if (list[middle] < value) low = middle + 1
    else high = middle
  }
  return low
}

function solve(input: string) {
  const [[n], parents, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const children: number[][] = Array.from({ length: n + 1 }, () => [])
  parents.forEach((parent, i) => children[parent].push(i + 1))

  const level = new Int32Array(n + 1).fill(-1)
  const number = new Int32Array(n + 1)
  const end = new Int32Array(n + 1)
  const levels: number[][] = []
  const people: number[] = []
  const stack = [0]
  while (stack.length > 0) {
    const person = stack.pop()!
    if (person < 0) {
      end[people[-person]] = people.length
      continue
    }
    number[person] = people.length
    people.push(person)
    if (person > 0) {
      level[person] = level[parents[person - 1]] + 1
      if (levels.length === level[person]) levels.push([])
      levels[level[person]].push(number[person])
      stack.push(-number[person])
    }
    for (const child of children[person]) stack.push(child)
  }

  function answer([person, up]: number[]) {
    if (level[person] < up) return 0
    const above = levels[level[person] - up]
    const ancestor = above[countBelow(above, number[person] + 1) - 1]
    const same = levels[level[person]]
    return countBelow(same, end[people[ancestor]]) - countBelow(same, ancestor) - 1
  }

  return questions.map(answer).join(" ")
}
