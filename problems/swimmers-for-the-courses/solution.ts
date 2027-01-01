type Course = { place: number; missing: number; size: number; joined: number }

const weight = (course: Course) => course.size * (course.size + 1)

function better(a: Course, b: Course) {
  const difference = a.missing * weight(b) - b.missing * weight(a)
  return difference > 0 || (difference === 0 && a.place < b.place)
}

function solve(input: string) {
  const [[n, k], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const courses = lines.map(([p, t], place) => ({ place, missing: t - p, size: t, joined: 0 }))
  const heap = [...courses]

  function sink(from: number) {
    const course = heap[from]
    let i = from
    while (i * 2 + 1 < n) {
      let child = i * 2 + 1
      if (child + 1 < n && better(heap[child + 1], heap[child])) child++
      if (better(course, heap[child])) break
      heap[i] = heap[child]
      i = child
    }
    heap[i] = course
  }

  for (let i = Math.floor(n / 2); i >= 0; i--) sink(i)
  for (let child = 0; child < k; child++) {
    heap[0].size++
    heap[0].joined++
    sink(0)
  }

  return courses.map((course) => course.joined).join(" ")
}
