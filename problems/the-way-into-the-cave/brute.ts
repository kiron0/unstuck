function solve(input: string) {
  const steps = input.trim().split("/").filter((step) => step.length > 0 && step !== ".")
  if (steps.length > 4000) throw new Error("Too many steps for this way")
  for (let i = steps.indexOf(".."); i >= 0; i = steps.indexOf("..")) {
    if (i === 0) steps.splice(0, 1)
    else steps.splice(i - 1, 2)
  }
  return steps.length ? steps.map((step) => "/" + step).join("") : "/"
}
