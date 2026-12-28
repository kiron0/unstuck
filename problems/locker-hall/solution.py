def main():
    n, a, b = map(int, input().split())

    touches = [0] * (n + 1)
    for student in range(a, min(b, n // 2) + 1):
        for locker in range(student, n + 1, student):
            touches[locker] += 1
    for locker in range(max(a, n // 2 + 1), b + 1):
        touches[locker] += 1

    most = max(touches[1:])
    print(touches.index(most, 1), most)


main()
