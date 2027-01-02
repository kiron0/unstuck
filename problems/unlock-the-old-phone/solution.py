def main():
    a, b = map(int, input().split())
    dots = "".join(input().strip() for _ in range(3))
    working = [i for i in range(9) if dots[i] == "."]
    used = [dot == "#" for dot in dots]
    used.append(True)

    def between(first, second):
        if (first // 3 + second // 3) % 2 == 0 and (first % 3 + second % 3) % 2 == 0:
            return (first + second) // 2
        return 9

    steps = [[(j, between(i, j)) for j in working] for i in range(9)]
    steps.append([(j, 9) for j in working])

    def count(last, length):
        patterns = 1 if length >= a else 0
        if length == b:
            return patterns
        for dot, middle in steps[last]:
            if not used[dot] and used[middle]:
                used[dot] = True
                patterns += count(dot, length + 1)
                used[dot] = False
        return patterns

    print(count(9, 0))


main()
