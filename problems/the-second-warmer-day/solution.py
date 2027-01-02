def main():
    n = int(input())
    days = list(map(int, input().split()))
    answers = [0] * n
    first = []
    second = []
    for day, warmth in enumerate(days):
        while second and days[second[-1]] < warmth:
            waiting = second.pop()
            answers[waiting] = day - waiting
        start = len(first)
        while start and days[first[start - 1]] < warmth:
            start -= 1
        second += first[start:]
        del first[start:]
        first.append(day)
    print(*answers)


main()
