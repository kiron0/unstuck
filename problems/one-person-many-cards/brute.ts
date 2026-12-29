function solve(input: string) {
  const [size, ...lines] = input.trim().split("\n")
  if (Number(size) > 1000) throw new Error("Too many cards for this way")
  let people: Set<string>[] = []
  for (const line of lines) {
    const contacts = line.split(" ")
    const same = people.filter((person) => contacts.some((contact) => person.has(contact)))
    people = people.filter((person) => !same.includes(person))
    people.push(new Set([...contacts, ...same.flatMap((person) => [...person])]))
  }
  return `${people.length} ${Math.max(...people.map((person) => person.size))}`
}
