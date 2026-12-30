def main():
    notes = input().strip()
    tune = input().strip()
    m = len(tune)
    places = {}
    for i in range(m - 1, -1, -1):
        places.setdefault(tune[i], []).append(i)
    latest = [0] * (m + 1)
    best = (len(notes) + 1, 0)
    for i, note in enumerate(notes, 1):
        latest[0] = i
        for heard in places.get(note, ()):
            latest[heard + 1] = latest[heard]
        if note == tune[-1] and latest[m]:
            best = min(best, (i - latest[m] + 1, latest[m]))
    size, first = best
    print(f"{first} {first + size - 1}" if first else "none")


main()
