function solve(input: string) {
  const [, first, ...links] = input.trim().split(/\s+/).map(Number)
  const behind = [0, ...links]

  let done = first
  for (let size = 2; behind[done] !== 0; size++) {
    let count = 0
    let end = done
    while (count < size && behind[end] !== 0) {
      end = behind[end]
      count++
    }
    if (count % 2 === 1) {
      done = end
      continue
    }
    const start = behind[done]
    const rest = behind[end]
    let front = rest
    let person = start
    while (person !== rest) {
      const next = behind[person]
      behind[person] = front
      front = person
      person = next
    }
    behind[done] = front
    done = start
  }
  return behind.slice(1).join(" ")
}
