function solve(input: string) {
  const [code, , line] = input.trim().split("\n")
  let tape = ""
  for (const sign of code) {
    tape = /[a-z]/.test(sign) ? tape + sign : tape.repeat(Number(sign))
    if (tape.length > 1000000) throw new Error("The tape is too long for this way")
  }
  return line.split(" ").map((place) => tape[Number(place) - 1]).join("")
}
