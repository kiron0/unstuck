function solve(input: string) {
  const way: string[] = []

  for (const step of input.trim().split("/")) {
    if (step === "" || step === ".") continue
    if (step === "..") way.pop()
    else way.push(step)
  }

  return "/" + way.join("/")
}
